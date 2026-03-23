"use client";

import { Job } from "@/types";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export const JobContext = createContext<{
  jobs: Job[];
  setJobs: (jobs: Job[]) => void;
  addJob: (job: Job) => void;
  updateJob: (jobId: string, updates: Partial<Job>) => void;
  removeJob: (jobId: string) => void;
}>({
  jobs: [],
  setJobs: () => {},
  addJob: () => {},
  updateJob: () => {},
  removeJob: () => {},
});

export const JobProvider = ({ children }: { children: ReactNode }) => {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    const savedJobs = localStorage.getItem("downloadJobs");
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  const addJob = (job: Job) => {
    setJobs((prevJobs) => {
      const updatedJobs = [job, ...prevJobs];
      localStorage.setItem("downloadJobs", JSON.stringify(updatedJobs));
      return updatedJobs;
    });
  };

  const updateJob = (jobId: string, updates: Partial<Job>) => {
    setJobs((prevJobs) => {
      const updatedJobs = prevJobs.map((job) =>
        job.jobId === jobId ? { ...job, ...updates } : job,
      );
      localStorage.setItem("downloadJobs", JSON.stringify(updatedJobs));
      return updatedJobs;
    });
  };

  const removeJob = (jobId: string) => {
    setJobs((prevJobs) => {
      const updatedJobs = prevJobs.filter((job) => job.jobId !== jobId);
      localStorage.setItem("downloadJobs", JSON.stringify(updatedJobs));
      return updatedJobs;
    });
  };

  return (
    <JobContext.Provider
      value={{ jobs, setJobs, addJob, updateJob, removeJob }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJob = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error("useJob must be used within a JobProvider");
  }
  return context;
};
