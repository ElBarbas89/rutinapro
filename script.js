const workoutData = {
    lunes: {
        title: "Lunes: Torso 'Push'",
        desc: "Pecho, hombros y tríceps. Poniéndonos anchos.",
        exercises: [
            { name: "Press de Banca (Barra)", sets: 4, reps: "8-10", note: "Baja lento, sube explosivo." },
            { name: "Remo con Mancuerna", sets: 3, reps: "10-12", note: "Lleva el codo a la cadera." },
            { name: "Press Militar (Mancuernas)", sets: 3, reps: "10", note: "No bloquees codos arriba." },
            { name: "Jalón al Pecho", sets: 3, reps: "12", note: "Espalda ligeramente inclinada." },
            { name: "Extensiones de Tríceps", sets: 3, reps: "15", note: "Aísla el músculo bien." },
            { name: "Curl de Bíceps (Martillo)", sets: 3, reps: "12", note: "Mano neutra para el braquial." }
        ]
    },
    martes: {
        title: "Martes: Pierna 'Cuádriceps'",
        desc: "Hoy se camina raro al salir del gym.",
        exercises: [
            { name: "Sentadilla Libre", sets: 4, reps: "8", note: "Profundidad ante todo." },
            { name: "Prensa de Piernas", sets: 3, reps: "12", note: "No estires rodillas al 100%." },
            { name: "Extensiones de Cuádriceps", sets: 3, reps: "15", note: "Pausa 1s en la contracción." },
            { name: "Peso Muerto Rumano", sets: 3, reps: "12", note: "Mantén la barra pegada a ti." },
            { name: "Gemelos de Pie", sets: 4, reps: "20", note: "Siente el estirón abajo." },
            { name: "Plancha Abdominal", sets: 3, reps: "60s", note: "Ombligo hacia adentro." }
        ]
    },
    jueves: {
        title: "Jueves: Torso 'Pull'",
        desc: "Espalda de acero y brazos de piedra.",
        exercises: [
            { name: "Dominadas o Jalón", sets: 4, reps: "10", note: "Abre bien ese dorsal." },
            { name: "Press Inclinado (Mancuernas)", sets: 3, reps: "10-12", note: "Ángulo de 30-45 grados." },
            { name: "Remo con Barra (T-Bar)", sets: 3, reps: "10", note: "Pecho contra el soporte." },
            { name: "Elevaciones Laterales", sets: 4, reps: "15", note: "Brazos como alas." },
            { name: "Curl de Bíceps (Barra)", sets: 3, reps: "12", note: "Estira el brazo completo." },
            { name: "Press Francés", sets: 3, reps: "12", note: "Lleva la barra a la frente." }
        ]
    },
    viernes: {
        title: "Viernes: Pierna 'Posterior'",
        desc: "Cerrando la semana con potencia.",
        exercises: [
            { name: "Peso Muerto Convencional", sets: 3, reps: "6-8", note: "Empuja el piso con los talones." },
            { name: "Hip Thrust", sets: 3, reps: "10-12", note: "Mentón pegado al pecho." },
            { name: "Curl Femoral", sets: 3, reps: "12-15", note: "Control absoluto." },
            { name: "Zancadas", sets: 3, reps: "12 p/p", note: "Rodilla casi toca el suelo." },
            { name: "Gemelos Sentado", sets: 4, reps: "15", note: "Sube bien los talones." },
            { name: "Elevación de Piernas", sets: 3, reps: "20", note: "Controla la bajada." }
        ]
    }
};

let currentDay = 'lunes';
let completedData = JSON.parse(localStorage.getItem('gymTrackerProgressV2')) || {};

function switchDay(day) {
    currentDay = day;
    document.querySelectorAll('.day-btn').forEach(btn => {
        btn.classList.remove('tab-active');
        btn.classList.add('text-slate-500');
    });
    document.getElementById(`btn-${day}`).classList.add('tab-active');
    document.getElementById(`btn-${day}`).classList.remove('text-slate-500');
    renderExercises();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSet(exerciseIdx, setIdx) {
    const id = `${currentDay}-${exerciseIdx}-${setIdx}`;
    completedData[id] = !completedData[id];
    localStorage.setItem('gymTrackerProgressV2', JSON.stringify(completedData));
    
    // Vibración ligera para feedback (si el dispositivo lo soporta)
    if (window.navigator.vibrate) window.navigator.vibrate(10);
    
    renderExercises();
}

function resetAll() {
    if(confirm('¿Seguro que quieres limpiar el progreso de hoy?')) {
        Object.keys(completedData).forEach(key => {
            if (key.startsWith(currentDay)) delete completedData[key];
        });
        localStorage.setItem('gymTrackerProgressV2', JSON.stringify(completedData));
        renderExercises();
    }
}

function renderExercises() {
    const container = document.getElementById('exercise-list');
    const data = workoutData[currentDay];
    
    document.getElementById('day-title').innerText = data.title;
    document.getElementById('day-desc').innerText = data.desc;
    
    let totalSets = 0;
    let finishedSets = 0;

    container.innerHTML = data.exercises.map((ex, exIdx) => {
        let exerciseSetsHtml = '';
        for(let s = 1; s <= ex.sets; s++) {
            const setId = `${currentDay}-${exIdx}-${s}`;
            const isDone = completedData[setId];
            totalSets++;
            if(isDone) finishedSets++;

            exerciseSetsHtml += `
                <button onclick="toggleSet(${exIdx}, ${s})" 
                        class="w-12 h-12 rounded-2xl border-2 font-bold text-sm flex items-center justify-center transition-all duration-200
                        ${isDone ? 'bg-yellow-500 border-yellow-500 text-slate-950 scale-95 shadow-inner' : 'border-slate-800 text-slate-400 hover:border-slate-600 active:bg-slate-800'}">
                    ${s}
                </button>
            `;
        }

        return `
            <div class="bg-slate-900/40 border border-slate-800/60 rounded-[2rem] p-6 backdrop-blur-sm">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="font-black text-white text-lg tracking-tight">${ex.name}</h3>
                        <p class="text-[11px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                            ${ex.reps} Reps • <span class="text-yellow-500/80">${ex.note}</span>
                        </p>
                    </div>
                </div>
                <div class="flex flex-wrap gap-3">
                    ${exerciseSetsHtml}
                </div>
            </div>
        `;
    }).join('');

    const progress = totalSets > 0 ? (finishedSets / totalSets) * 100 : 0;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

window.onload = () => switchDay('lunes');