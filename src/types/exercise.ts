// src/types/exercise.ts
export interface Exercise {
    id: string;
    name: string;
    muscles: string[];
    sets: string;
    reps: string;
    tip: string;
}

export interface MuscleGroup {
    id: string;
    name: string;
    emoji: string;
    color: string;
    exercises: Exercise[];
}
