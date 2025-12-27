# Fitness Recommender App - Code Documentation

## Overview

A React Native + Expo + TypeScript app that recommends safe exercises based on user medical conditions, tracks calories burned, and helps users reach fitness goals. Uses mock data now; swap in MySQL/PHPMyAdmin later.

---

## Project Structure

```
my-fitness-app/
├── src/
│   ├── App.tsx                          # Main app entry point
│   ├── types.ts                         # Shared TypeScript types
│   ├── components/
│   │   ├── ConditionsToggle.tsx         # Medical condition toggles (Asthma, Heart)
│   │   ├── ExerciseList.tsx             # Displays allowed exercises
│   │   ├── RecommendationList.tsx       # Shows recommended routine & calorie summary
│   │   └── WorkoutHistory.tsx           # Displays today's workout history
│   ├── data/
│   │   ├── exercises.ts                 # Exercise database (intensity, calories/min, restrictions)
│   │   └── mockData.ts                  # Dummy users and workout history
│   ├── hooks/
│   │   └── useRecommendations.ts        # Business logic to compute recommendations
│   └── services/
│       ├── userService.ts               # Manages user data (mock — replace with MySQL API)
│       └── workoutService.ts            # Manages workout history (mock — replace with MySQL API)
├── package.json
├── tsconfig.json
└── app.json
```

---

## File Explanations

### **src/types.ts**
Defines shared TypeScript interfaces and types.

```typescript
export type Condition = 'asthma' | 'heart';  // Medical conditions
export type Exercise = {
  id: string;
  name: string;
  intensity: 'light' | 'moderate' | 'high';
  caloriesPerMin: number;
  restrictedFor?: Condition[];             // Conditions that restrict this exercise
};
```

**Purpose**: Ensures type safety across components and services.

---

### **src/data/exercises.ts**
Static exercise database with details.

```typescript
export const EXERCISES: Exercise[] = [
  { id: 'run', name: 'Running', intensity: 'high', caloriesPerMin: 11, restrictedFor: ['asthma', 'heart'] },
  { id: 'squat', name: 'Squats', intensity: 'moderate', caloriesPerMin: 6, restrictedFor: [] },
  // ... more exercises
];
```

**Purpose**: Stores all available exercises and their properties (calories burned, restrictions).

---

### **src/data/mockData.ts**
Dummy data for testing. Replace with MySQL API calls later.

```typescript
export const MOCK_USERS: MockUser[] = [
  { id: 1, name: 'John Doe', age: 30, weight: 70, calorieGoal: 300, conditions: [] },
  { id: 2, name: 'Jane Smith', age: 28, weight: 65, calorieGoal: 250, conditions: ['asthma'] },
];

export const MOCK_WORKOUTS: MockWorkout[] = [
  { id: 1, userId: 1, exerciseName: 'Running', duration: 20, caloriesBurned: 220, date: '2025-12-25' },
];
```

**Purpose**: Provides sample user profiles and workout history for development.

---

### **src/hooks/useRecommendations.ts**
Computes exercise recommendations based on allowed exercises and calorie target.

```typescript
export function computeRecommendations(allowedExercises: Exercise[], targetCalories: number) {
  // 1. Loop through allowed exercises with default duration (10 min each)
  // 2. Accumulate calories burned
  // 3. If under target, add extra minutes to first exercise
  return { recs, total, target };
}
```

**Logic**:
- Takes list of safe exercises (filtered by conditions)
- Allocates 10 minutes per exercise by default
- If total < target, adds extra minutes to first exercise to reach goal
- Returns array of recommendations with duration and estimated calories

**Purpose**: Core business logic for personalization.

---

### **src/services/userService.ts**
Mock user management service.

```typescript
class UserService {
  getCurrentUser(): MockUser { /* returns user data */ }
  updateUser(userId: number, updates: Partial<MockUser>): void { /* saves updates */ }
  setCurrentUser(userId: number): void { /* switches active user */ }
}
```

**Purpose**: 
- Loads user profile (age, weight, calorie goal, conditions)
- Stores profile updates
- Manages current active user

**Future**: Replace this with:
```typescript
// Example: API call to MySQL
async getCurrentUser(): Promise<User> {
  const res = await fetch('http://your-backend/api/users/1');
  return res.json();
}
```

---

### **src/services/workoutService.ts**
Mock workout history service.

```typescript
class WorkoutService {
  saveWorkout(userId, exerciseName, duration, caloriesBurned): MockWorkout { /* saves */ }
  getWorkoutsByUser(userId): MockWorkout[] { /* retrieves */ }
  getTotalCaloriesToday(userId): number { /* sums today's calories */ }
}
```

**Purpose**:
- Logs completed workouts
- Retrieves workout history by user and date
- Calculates total calories burned today

**Future**: Replace with MySQL API calls.

---

### **src/components/ConditionsToggle.tsx**
UI component for medical condition selection.

```typescript
type Props = {
  hasAsthma: boolean;
  setHasAsthma: (v: boolean) => void;
  hasHeart: boolean;
  setHasHeart: (v: boolean) => void;
};
```

**Renders**:
- Two `Switch` components (Asthma, Heart Problems)
- Updates parent state when toggled

**Purpose**: Allows users to select/deselect medical conditions.

---

### **src/components/ExerciseList.tsx**
Displays all exercises safe for the user.

```typescript
type Props = { exercises: Exercise[] };
```

**Renders**:
- `FlatList` of exercises filtered by conditions
- Each row shows exercise name, intensity level, and calories/min
- Empty message if no exercises available for conditions

**Purpose**: Shows filtered exercise options based on medical conditions.

---

### **src/components/RecommendationList.tsx**
Shows the computed workout routine and goal progress.

```typescript
type Props = { recs: Rec[]; total: number; target: number };
```

**Renders**:
- Each recommended exercise with duration and estimated calories
- Total calories summary
- Message: "Goal reached ✅" or "Under target by X cal"

**Purpose**: Displays personalized routine and calorie tracking feedback.

---

### **src/components/WorkoutHistory.tsx**
Shows today's logged workouts and cumulative calories.

```typescript
type Props = { userId?: number };
```

**Renders**:
- List of workouts completed today
- Exercise name, duration, and calories burned per workout
- Total calories burned today

**Purpose**: Provides workout history and daily calorie tracking.

---

### **src/App.tsx**
Main application entry point; orchestrates all components.

**Flow**:
1. Loads current user from `userService` (mocks user profile)
2. Initializes state: age, weight, targetCalories, asthma, heart flags
3. Filters exercises via `allowedExercises` (if-else logic):
   - If asthma: exclude high-intensity exercises
   - If heart: exclude high-intensity exercises
4. Calls `computeRecommendations()` to generate routine
5. Renders components in sequence:
   - Input fields (age, weight, target)
   - ConditionsToggle (asthma/heart switches)
   - ExerciseList (safe exercises)
   - RecommendationList (routine + summary)
   - WorkoutHistory (today's workouts)

**Key Logic** (Medical Condition Filter):
```typescript
const allowedExercises = useMemo(() => {
  return EXERCISES.filter(ex => {
    if (selectedConditions.includes('asthma') && 
        (ex.intensity === 'high' || ex.restrictedFor?.includes('asthma'))) {
      return false; // Hide high-intensity and asthma-restricted exercises
    }
    if (selectedConditions.includes('heart')) {
      if (ex.intensity === 'high' || ex.restrictedFor?.includes('heart')) 
        return false; // Show only light/moderate exercises
    }
    return true; // Include in allowed list
  });
}, [selectedConditions]);
```

---

## How to Run

### Setup
```bash
cd my-fitness-app
npm install
```

### Start Dev Server
```bash
npx expo start
```

### Run on Android (USB Debugging)
```bash
# In the terminal after running `npx expo start`:
# Press 'a' to open on a connected Android device or emulator
```

### Run on Web (for quick testing)
```bash
npx expo start --web
```

---

## How to Integrate MySQL

Replace mock services with API calls:

### 1. Update `userService.ts`
```typescript
// Replace getCurrentUser() with:
async getCurrentUser(): Promise<User> {
  const res = await fetch('http://your-backend:3000/api/users/1');
  return res.json();
}
```

### 2. Update `workoutService.ts`
```typescript
// Replace saveWorkout() with:
async saveWorkout(userId, exerciseName, duration, caloriesBurned) {
  const res = await fetch('http://your-backend:3000/api/workouts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, exerciseName, duration, caloriesBurned, date: new Date().toISOString().split('T')[0] }),
  });
  return res.json();
}
```

### 3. Backend Tables (MySQL)
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  age INT,
  weight DECIMAL(5,2),
  calorie_goal INT,
  conditions JSON
);

CREATE TABLE workouts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  exercise_name VARCHAR(100),
  duration INT,
  calories_burned DECIMAL(7,2),
  date DATE,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE exercises (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100),
  intensity ENUM('light', 'moderate', 'high'),
  calories_per_min DECIMAL(5,2),
  restricted_for JSON
);
```

---

## Feature Checklist

- ✅ **Medical Condition Filter**: If-else logic filters exercises by asthma/heart
- ✅ **Personalized Recommendations**: Suggests exercises, duration, and calories based on conditions and goal
- ✅ **Calorie Tracker**: Computes calories burned and shows progress vs. target
- ✅ **Simple UI**: Clean React Native interface with StyleSheets
- ✅ **Mock Data**: Dummy users and workouts ready for testing
- ⏳ **MySQL Integration**: Ready to swap services with API calls

---

## Troubleshooting

**Red errors in VS Code**: Make sure you opened `my-fitness-app` folder, not the parent `fitness` folder.

**App won't start**: Run `npm install` and `npx expo start` from the `my-fitness-app` directory.

**USB debugging not working**: 
- Enable Developer Options on Android device
- Enable USB Debugging
- Connect via USB
- Run `npx expo start` and press `a`

---

## Next Steps

1. Test on Android device with mock data
2. Set up your MySQL backend (PHPMyAdmin)
3. Replace `userService` and `workoutService` with API calls
4. Add workout logging UI (button to save completed exercises)
5. Add user profile screen to switch between users
