
var GameAudio = {

    music: new Audio("../assets/audio/music.mp3"),
    bark: new Audio("../assets/audio/washmybelleh.mp3"),
    whine: new Audio("../assets/audio/yay.mp3"),

    muted: false,
    soundLoopStarted: false,

    // START THE AUDIO
    start: function() {

        if (this.music.paused && !this.muted) {

            this.music.loop = true;
            this.music.volume = 0.3;
            this.music.play();
        }

        // Start random sounds only once
        if (!this.soundLoopStarted && !this.muted) {

            this.soundLoopStarted = true;
            this.playPibbleSound();
        }
    },

    // PLAY RANDOM PIBBLE SOUNDS
    playPibbleSound: function() {

        var audio = this;

        if (this.muted) {
            this.soundLoopStarted = false;
            return;
        }

        var randomNumber = Math.random();

        if (randomNumber < 0.5) {
            this.bark.currentTime = 0;
            this.bark.play();
        } else {
            this.whine.currentTime = 0;
            this.whine.play();
        }

        var waitTime = 1800 + Math.random() * 4200;

        setTimeout(function() {
            audio.playPibbleSound();
        }, waitTime);
    },

    // MUTE OR UNMUTE THE AUDIO
    toggle: function() {

        this.muted = !this.muted;

        if (this.muted) {

            this.music.pause();
            this.bark.pause();
            this.whine.pause();

        } else {

            this.music.play();

            if (!this.soundLoopStarted) {
                this.start();
            }
        }

        return this.muted;
    }

};
