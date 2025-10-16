//browsers block autoplay of audio/video with sound unless there is user interaction..so I added a click listener to the document to start the audio
document.addEventListener("click", function () {
    let audio = new Audio("sound.mp3");
    audio.loop = true;
    audio.play();
});