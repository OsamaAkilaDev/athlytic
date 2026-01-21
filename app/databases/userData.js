import Dexie from "dexie";

export const db = new Dexie("FitnessAppDB");

db.version(1).stores({
  user: "id",
  dailyStats: "++id, date",
  lifetimeStats: "id",
});

export async function userInit(userData) {
  await db.user.put({ id: 1, ...userData });
  console.log(await db.user.get(1));
}

export async function isUserInitialized() {
  const userObj = await db.user.get(1);
  console.log(!!userObj?.name);
  return !!userObj?.name;
}

export async function getPropertyOfDate(
  propertyName,
  date = new Date().toISOString().split("T")[0]
) {
  const stats = await db.dailyStats.where("date").equals(date).first();
  return stats ? stats[propertyName] || 0 : 0;
}

export async function setPropertyOfDate(
  propertyName,
  value,
  date = new Date().toISOString().split("T")[0]
) {
  const stats = await db.dailyStats.where("date").equals(date).first();

  if (stats) {
    // update existing record
    await db.dailyStats.update(stats.id, { [propertyName]: value });
  } else {
    // create new record
    await db.dailyStats.add({ date, [propertyName]: value });
  }
}

export async function saveTodaysSteps(steps) {
  const today = new Date().toISOString().split("T")[0];

  // Get user data
  const user = await db.user.get(1);
  if (!user?.height || !user?.weight) return;

  const calories = calculateCaloriesFromSteps(steps, user.height, user.weight);

  const todayStats = await db.dailyStats.where("date").equals(today).first();

  if (todayStats) {
    await db.dailyStats.update(todayStats.id, {
      steps,
      calories,
    });
  } else {
    await db.dailyStats.add({
      date: today,
      steps,
      calories,
    });
  }
}

function calculateCaloriesFromSteps(steps, heightCm, weightKg) {
  const stepLengthMeters = (heightCm * 0.415) / 100;
  const distanceKm = (steps * stepLengthMeters) / 1000;
  const calories = distanceKm * weightKg * 0.9;

  return Math.round(calories); // kcal
}

export async function calculateLifetimeStats() {
  // Get all daily stats
  const allDailyStats = await db.dailyStats.toArray();
  if (!allDailyStats.length)
    return { steps: 0, calories: 0, distanceCovered: 0 };

  // Get user for height (needed for distance calculation)
  const user = await db.user.get(1);
  if (!user?.height || !user?.weight)
    return { steps: 0, calories: 0, distanceCovered: 0 };

  // Sum steps and calories
  const totalSteps = allDailyStats.reduce(
    (sum, day) => sum + (day.steps || 0),
    0
  );
  const totalCalories = allDailyStats.reduce(
    (sum, day) => sum + (day.calories || 0),
    0
  );

  // Calculate distance
  const stepLengthMeters = (user.height * 0.415) / 100; // convert cm to meters
  const distanceKm = (totalSteps * stepLengthMeters) / 1000; // meters → km

  // Optional: save/update lifetime stats in db
  const existingLifetime = await db.lifetimeStats.get(1);
  if (existingLifetime) {
    await db.lifetimeStats.update(1, {
      steps: totalSteps,
      calories: totalCalories,
      distanceCovered: Math.round(distanceKm * 100) / 100, // rounded to 2 decimals
    });
  } else {
    await db.lifetimeStats.add({
      id: 1,
      steps: totalSteps,
      calories: totalCalories,
      distanceCovered: Math.round(distanceKm * 100) / 100,
    });
  }

  return {
    steps: totalSteps,
    calories: totalCalories,
    distanceCovered: Math.round(distanceKm * 100) / 100,
  };
}

// export async function

/* 
USER DATA STRUCTURE
{
  name,
  height (in cm),
  weight (in kg),
  gender (MALE OR FEMALE)
  birthday,
  joinDate,
  lifetimeStats: {
    steps,
    calories (in kcal),
    workouts,
    distanceCovered (in km)
  },
  dailyStats: [
    {
      date,
      steps,
      calories (in kcal),
      waterIntake (in liters),
      heartRate (average bpm),
      sleepTime (in hours),
      activeWorkoutProgress: [
      { name, prog }, ... ],
      foodIntake: {
        breakfast: [ { name, serving, calories (in kcal) }, ... ],
        lunch: [ { name, serving, calories (in kcal) }, ... ],
        dinner: [ { name, serving, calories (in kcal) }, ... ],
        extra: [ { name, serving, calories (in kcal) }, ... ],
      }
    }
  ]
}
*/
