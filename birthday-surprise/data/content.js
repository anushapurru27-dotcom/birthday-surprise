// =====================================================
//  EDIT EVERYTHING HERE - names, messages, photos, song
// =====================================================

export const content = {
  // Friend's name shown on the birthday slide
  name: "  ",

  // Your name shown at the end (optional, set "" to hide)
  from: "Your Love 🫂",

  // Song file: put your mp3 in the /public folder and match the name here
  song: "/birthdaysong.mp3",

  // ---------- Slide 1: Birthday ----------
  birthday: {
    title: "Happy Birthday \n Sarpanch bro! 🎉",
    subtitle: "Today the world celebrates the day you were born",
    message:
      "May this year bring you laughter that hurts your cheeks, peace that fills your heart, and every dream you've been quietly carrying.",
  },

  // ---------- Slide 2: Career (emotional) ----------
  career: {
    title: "About Your Journey",
    // Each line appears one after another. Lines with accent: true are highlighted.
   lines: [
  { text: "From our college days till today, you've been my safest place. 🖤" },
  { text: "Every moment with you felt so memorable, I never even noticed the time passing." , accent: true  },
  { text: "Wherever you go, whoever you become, I'll always be there "},
  { text: "I still miss those late night talks, bro. ", accent: true },
   { text: "Life got busy and the nights got shorter, but my heart is still sitting right beside you." },
   { text: "Wherever you go, whoever you become, I'll always be there ", accent: true },
  { text: "I know the road wasn't easy, and some days must feel heavy." },
  // { text: "Wherever you go, whoever you become, I'll always be there ", accent: true },
   { text: "I'm so proud of you my sarpanch 😍. ", accent: true },
  // { text: "And look at you now... a sarpanch." },
],
  },

  // ---------- Slide 3: Memories ----------
  memories: {
    title: "Our Memories",
    // Put photos in /public/photos and list them here (jpg/png/webp).
    // Add or remove items freely.
    photos: [
  { src: "/photos/photos1.jpg", caption: "Where it all started" },
  { src: "/photos/photos2.jpg", caption: "Our crazy days" },
  { src: "/photos/photos3.jpg", caption: "Laughing for no reason" },
  { src: "/photos/photos4.jpg", caption: "Never forgetting this one" },
  { src: "/photos/photos5.jpg", caption: "Always together" },
  { src: "/photos/photos6.jpg", caption: "Another great memory" },
],
    closing:
      "Thank you for every memory. Here's to making a thousand more.",
  },
};
