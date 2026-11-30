var GameAudio = {

    // Create the audio files
    music: new Audio("../assets/audio/music.mp3"),

    bark: new Audio("../assets/audio/washmybelleh.mp3"),

    whine: new Audio("../assets/audio/yay.mp3"),

    muted: false,


    // START THE AUDIO
    start: function() {

        // Don't start music if it is already playing
        if (this.music.paused) {

            this.music.loop = true;
            this.music.volume = 0.3;

            this.music.play();
        }

        // Start random pibble sounds
        this.playPibbleSound();
    },


    // PLAY RANDOM PIBBLE SOUNDS
    playPibbleSound: function() {

        var audio = this;

        // Stop if the sound is muted
        if (this.muted) {
            return;
        }

        // Choose a random sound
        var randomNumber = Math.random();

        if (randomNumber < 0.5) {

            this.bark.play();

        } else {

            this.whine.play();
        }

        // Play another sound after a random amount of time
        var waitTime = 1800 + Math.random() * 4200;

        setTimeout(function() {
            if (!audio.muted) {
                audio.playPibbleSound();
            }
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
        }

        return this.muted;
    }

};