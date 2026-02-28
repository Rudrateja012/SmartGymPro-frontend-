import { useState, useEffect } from 'react';
import { Sparkles, Utensils, Flame, Droplets, Apple, Coffee, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AIDietPlan = () => {
    const { user } = useAuth();
    const [isGenerating, setIsGenerating] = useState(false);
    const [dietPlan, setDietPlan] = useState(null);

    // Derive goal from user weights
    const target = user?.targetWeight || 0;
    const current = user?.currentWeight || 0;

    let goalType = "maintenance";
    if (target > current + 1) goalType = "bulking";
    if (target < current - 1) goalType = "cutting";

    // Simulate AI Generation
    const generatePlan = () => {
        setIsGenerating(true);
        setDietPlan(null);

        // Fake API delay
        setTimeout(() => {
            let plan = {};

            if (goalType === "cutting") {
                plan = {
                    calories: 1800,
                    protein: 160,
                    carbs: 150,
                    fats: 60,
                    meals: [
                        { name: "Breakfast", food: "Oatmeal with whey protein & berries", time: "8:00 AM", icon: Coffee },
                        { name: "Lunch", food: "Grilled chicken breast, quinoa, and broccoli", time: "1:00 PM", icon: Utensils },
                        { name: "Snack", food: "Greek yogurt with almonds", time: "4:00 PM", icon: Apple },
                        { name: "Dinner", food: "Baked salmon with asparagus", time: "7:30 PM", icon: Utensils },
                    ]
                };
            } else if (goalType === "bulking") {
                plan = {
                    calories: 3200,
                    protein: 200,
                    carbs: 400,
                    fats: 90,
                    meals: [
                        { name: "Breakfast", food: "4 scrambled eggs, 2 slices whole wheat toast, avocado", time: "8:00 AM", icon: Coffee },
                        { name: "Lunch", food: "Large chicken burrito with rice and black beans", time: "1:00 PM", icon: Utensils },
                        { name: "Pre-Workout", food: "Banana and peanut butter bagel", time: "4:00 PM", icon: Apple },
                        { name: "Dinner", food: "Lean beef steak, sweet potato, and greens", time: "8:00 PM", icon: Utensils },
                        { name: "Late Snack", food: "Casein protein shake with whole milk", time: "10:30 PM", icon: Droplets },
                    ]
                };
            } else {
                plan = {
                    calories: 2400,
                    protein: 150,
                    carbs: 250,
                    fats: 80,
                    meals: [
                        { name: "Breakfast", food: "Veggie omelet and whole grain toast", time: "8:00 AM", icon: Coffee },
                        { name: "Lunch", food: "Turkey wrap with mixed greens and hummus", time: "1:30 PM", icon: Utensils },
                        { name: "Snack", food: "Mixed nuts and an apple", time: "4:30 PM", icon: Apple },
                        { name: "Dinner", food: "Grilled chicken, brown rice, side salad", time: "7:30 PM", icon: Utensils },
                    ]
                };
            }

            setDietPlan(plan);
            setIsGenerating(false);
        }, 2500); // 2.5 second fake delay
    };

    return (
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
                <div className="w-32 h-32 bg-indigo-500 rounded-full blur-3xl"></div>
            </div>

            <div className="flex items-center justify-between mb-6 relative z-10">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Sparkles className="text-indigo-400" size={24} />
                        AI Diet Plan
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                        Personalized nutrition matched to your {goalType} goals.
                    </p>
                </div>

                {!dietPlan && !isGenerating && (
                    <button
                        onClick={generatePlan}
                        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
                    >
                        <Sparkles size={16} />
                        Generate Plan
                    </button>
                )}
            </div>

            {isGenerating && (
                <div className="flex flex-col items-center justify-center py-12 text-slate-400 relative z-10">
                    <Loader2 className="animate-spin text-indigo-500 mb-4" size={40} />
                    <p className="font-medium animate-pulse text-indigo-300">Analyzing your biomechanics...</p>
                    <p className="text-sm mt-2">Calculating optimal macros for {user?.firstName || 'you'}</p>
                </div>
            )}

            {dietPlan && !isGenerating && (
                <div className="space-y-6 relative z-10 animate-fade-in">
                    {/* Macros Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/50">
                            <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1 flex items-center gap-1"><Flame size={12} className="text-orange-400" /> Calories</div>
                            <div className="text-2xl font-bold text-white">{dietPlan.calories}</div>
                            <div className="text-orange-400 text-xs">kcal/day</div>
                        </div>
                        <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/50">
                            <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Protein</div>
                            <div className="text-2xl font-bold text-white">{dietPlan.protein}g</div>
                            <div className="text-blue-400 text-xs">Muscle repair</div>
                        </div>
                        <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/50">
                            <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Carbs</div>
                            <div className="text-2xl font-bold text-white">{dietPlan.carbs}g</div>
                            <div className="text-green-400 text-xs">Primary energy</div>
                        </div>
                        <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/50">
                            <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Fats</div>
                            <div className="text-2xl font-bold text-white">{dietPlan.fats}g</div>
                            <div className="text-amber-400 text-xs">Hormone health</div>
                        </div>
                    </div>

                    {/* Meals List */}
                    <div className="space-y-3">
                        <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                            <Utensils size={18} className="text-indigo-400" />
                            Daily Schedule
                        </h3>
                        {dietPlan.meals.map((meal, index) => {
                            const Icon = meal.icon;
                            return (
                                <div key={index} className="flex gap-4 p-4 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/30 transition-colors group">
                                    <div className="mt-1 bg-slate-800 p-2 rounded-lg text-indigo-400 group-hover:bg-indigo-500/20 group-hover:text-indigo-300 transition-colors">
                                        <Icon size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-semibold text-slate-200">{meal.name}</h4>
                                            <span className="text-xs font-medium text-slate-500 bg-slate-800 px-2 py-1 rounded-md">{meal.time}</span>
                                        </div>
                                        <p className="text-slate-400 text-sm leading-relaxed">{meal.food}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            onClick={generatePlan}
                            className="text-xs text-slate-500 hover:text-indigo-400 transition-colors"
                        >
                            Regenerate specific to today
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIDietPlan;
