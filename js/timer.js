class QuizTimer {
    constructor(durationMinutes, onTick, onComplete) {
        this.duration = durationMinutes * 60;
        this.remaining = this.duration;
        this.onTick = onTick;
        this.onComplete = onComplete;
        this.interval = null;
    }

    start() {
        this.interval = setInterval(() => {
            this.remaining--;
            const mins = Math.floor(this.remaining / 60);
            const secs = this.remaining % 60;
            const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
            
            this.onTick(timeStr);

            if (this.remaining <= 0) {
                this.stop();
                this.onComplete();
            }
        }, 1000);
    }

    stop() {
        if (this.interval) clearInterval(this.interval);
    }

    getTimeTaken() {
        return this.duration - this.remaining;
    }
}