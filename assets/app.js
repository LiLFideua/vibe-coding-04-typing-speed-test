const texts = [
      "Small useful tools win because they respect attention and solve one sharp problem well.",
      "Fast feedback loops make programming feel playful, precise, and surprisingly calm.",
      "A polished interface is not decoration. It is the shortest path between intent and outcome."
    ];
    const prompt = document.querySelector("#prompt"), input = document.querySelector("#input");
    let text = texts[0], start = 0, sound = true, finished = false;
    function paint() {
      prompt.innerHTML = [...text].map((ch,i) => {
        const typed = input.value[i];
        const cls = typed == null ? (i === input.value.length ? "current" : "") : typed === ch ? "good" : "bad";
        return `<span class="char ${cls}">${ch === " " ? "&nbsp;" : ch}</span>`;
      }).join("");
    }
    function beep(ok) {
      if (!sound) return;
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      const ctx = new Audio();
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.frequency.value = ok ? 620 : 180; gain.gain.value = .03;
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + .035);
    }
    function stats() {
      if (!start && input.value) start = Date.now();
      const elapsed = start ? Math.max(1, Math.round((Date.now() - start) / 1000)) : 0;
      const errors = [...input.value].filter((ch,i) => ch !== text[i]).length;
      const correct = input.value.length - errors;
      const wpm = elapsed ? Math.round((correct / 5) / (elapsed / 60)) : 0;
      const acc = input.value.length ? Math.max(0, Math.round(correct / input.value.length * 100)) : 100;
      document.querySelector("#wpm").textContent = wpm;
      document.querySelector("#accuracy").textContent = `${acc}%`;
      document.querySelector("#time").textContent = `${elapsed}s`;
      document.querySelector("#errors").textContent = errors;
      if (input.value === text && !finished) { finished = true; document.querySelector("#result").textContent = `Result: ${wpm} WPM at ${acc}% accuracy in ${elapsed}s.`; }
    }
    input.addEventListener("input", e => { beep(text[input.value.length - 1] === input.value.at(-1)); paint(); stats(); });
    setInterval(stats, 500);
    document.querySelector("#next").onclick = () => { text = texts[Math.floor(Math.random() * texts.length)]; input.value = ""; start = 0; finished = false; document.querySelector("#result").textContent = "Complete the prompt to generate a shareable result."; paint(); stats(); };
    document.querySelector("#sound").onclick = e => { sound = !sound; e.target.textContent = sound ? "Sound on" : "Sound off"; };
    document.querySelector("#share").onclick = async () => navigator.clipboard.writeText(document.querySelector("#result").textContent);
    document.querySelector("#theme").onchange = e => {
      const map = { sky:["#7dd3fc","#101014"], matcha:["#86efac","#121711"], rose:["#f9a8d4","#171116"] };
      document.documentElement.style.setProperty("--accent", map[e.target.value][0]);
      document.body.style.background = `linear-gradient(135deg,${map[e.target.value][1]},#24202c 55%,#151922)`;
    };
    paint();

