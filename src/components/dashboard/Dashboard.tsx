"use client";

import { useState, useEffect, useCallback } from "react";
import type { User } from "firebase/auth";
import { doc, onSnapshot, setDoc, serverTimestamp, DocumentReference, DocumentData } from "firebase/firestore";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "./Header";
import ScheduleView from "./ScheduleView";
import ProgressView from "./ProgressView";
import { TOTAL_DAYS, TOTAL_CHAPTERS } from "@/lib/schedule-data";
import { Skeleton } from "../ui/skeleton";
import { useFirestore, errorEmitter, FirestorePermissionError, setDocumentNonBlocking } from "@/firebase";

interface DashboardProps {
  user: User;
}

export type StudyProgress = {
  [key: string]: boolean;
};

// This function creates the initial progress document without blocking.
// It includes error handling to emit a contextual permission error on failure.
function createInitialProgressDocument(docRef: DocumentReference<DocumentData>, userId: string) {
  const initialProgress = {
    userId: userId,
    progress: {},
    lastUpdated: serverTimestamp(),
  };
  
  // Use a non-blocking setDoc call with proper error handling.
  setDoc(docRef, initialProgress).catch((error) => {
    const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'create',
      requestResourceData: initialProgress,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
}

export default function Dashboard({ user }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("schedule");
  const [studyProgress, setStudyProgress] = useState<StudyProgress>({});
  const [loadingProgress, setLoadingProgress] = useState(true);
  const db = useFirestore();

  useEffect(() => {
    if (!user || !db) return;

    const docRef = doc(db, "userProgress", user.uid);
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setStudyProgress(docSnap.data().progress || {});
        } else {
          // If no document exists, create it for the new user non-blockingly.
          createInitialProgressDocument(docRef, user.uid);
          setStudyProgress({});
        }
        setLoadingProgress(false);
      },
      (error) => {
        // Create and emit a contextual permission error for the listener.
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'get',
        });
        errorEmitter.emit('permission-error', permissionError);
        
        // We don't log to console; the FirebaseErrorListener will throw the error.
        setLoadingProgress(false);
      }
    );

    return () => unsubscribe();
  }, [user, db]);

  const handleToggleComplete = useCallback(
    (slotId: string) => {
      if (!db || !user) return;
      const newProgress = { ...studyProgress, [slotId]: !studyProgress[slotId] };
      // Optimistically update UI
      setStudyProgress(newProgress);

      const docRef = doc(db, "userProgress", user.uid);
      
      setDocumentNonBlocking(docRef, { 
        progress: newProgress,
        lastUpdated: serverTimestamp() 
      }, { merge: true });

    },
    [studyProgress, user, db]
  );

  if (loadingProgress) {
    return (
      <>
        <Header user={user} />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-64 mx-auto mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-white/50 border border-gray-200/50 space-y-3"
              >
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
                <div className="space-y-2">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header user={user} />
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-primary mb-2 font-headline">
            30-Day Ethical Hacking Study Plan
          </h1>
          <p className="text-xl text-foreground/80">
            {TOTAL_CHAPTERS} Chapters mapped into 4 dedicated 3-hour slots per
            day.
          </p>
        </header>

        <div className="flex justify-center mb-8">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-auto"
          >
            <TabsList>
              <TabsTrigger value="schedule">Full Schedule</TabsTrigger>
              <TabsTrigger value="progress">Progress Tracker</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {activeTab === "schedule" ? (
          <ScheduleView
            studyProgress={studyProgress}
            onToggleComplete={handleToggleComplete}
            totalDays={TOTAL_DAYS}
          />
        ) : (
          <ProgressView studyProgress={studyProgress} />
        )}

        <div className="mt-8 text-center text-muted-foreground font-medium text-sm">
          *Note: Your progress is saved to your account and will sync across
          devices.*
        </div>
      </div>
    </>
  );
}
