// The ONE file to change for every update: raise "version" and add a note at the TOP of the list. "main" is the one line people see first.
// People see the newest note when an update is ready, and the whole list under Help > What's new.
self.APP = {
  id: 'my-happy-pet',
  name: 'My happy pet',
  version: '1.5.0',
  url: 'https://jimperry-panda2770.github.io/my-happy-pet/',
  // The address of the App Feedback script. It adds feedback and votes, and gives back only the ideas chosen for the voting list.
  inbox: 'https://script.google.com/macros/s/AKfycbxWFeZYZ_jLXmRfDBljal0DpfrA0Yle0DkfC4VlBH9cVe7kCep90bylw1IdiAhgvQhCvg/exec',
  // The page that lists all the apps. The menu and About this app link to it.
  more: 'https://jimperry-panda2770.github.io/app-list/',
  // The words beside the box for app details in Feedback.
  contextLabel: 'Include where I was in the game',
  qr: 'qr.svg',
  // In the room, short messages stay above these buttons. menus.css places them on the other screens.
  above: '#btns',
  // These need the grown-ups question. Feedback doesn't, so children can use it too.
  grownUps: { actions: ['vote', 'share', 'sharelink', 'apps', 'install', 'grownset', 'bksave'], text: 'This part has voting, sharing, backups and help for grown-ups.' },
  notes: [
    { version: '1.5.0', date: 'January 1, 2027', main: 'Short messages no longer cover buttons, and How to play has a read aloud button.', items: [
      'Messages such as Press back again to leave now stay clear of the buttons. Tap one to close it, or have it read aloud.',
      'Every step of How to play has the letter A with sound waves. Tap it to hear the step again, also with the sound off.',
      'The same letter A is now on the messages about your pet, in place of the speaker. Tap the message to hear it again, as before.'
    ] },
    { version: '1.4.2', date: 'December 31, 2026', main: 'From Pause, the picture in Feedback shows your game.', items: [
      'When you send feedback from Pause and add a picture, it shows your pet’s room instead of the Pause screen.',
      'Your pet’s name is still covered, and it still goes only if you tick its box.'
    ] },
    { version: '1.4.1', date: 'December 31, 2026', main: 'Presents no longer cover buttons, and damaged pets are repaired.', items: [
      'A present no longer covers the Food buttons on small phones, or with a phone on its side.',
      'On the smallest phones, Pause no longer covers the hearts.',
      'If part of a saved pet is ever damaged, the game repairs that part and keeps the rest. Before, it could get stuck.'
    ] },
    { version: '1.4.0', date: 'December 30, 2026', main: 'Your phone’s Back button works, and Feedback is easy to reach.', items: [
      'Your phone’s Back button pauses the game, or closes what’s open. From Pause, press it twice to leave.',
      'Feedback is on every screen and on Pause, without the math question. You can send another without starting over.',
      'Feedback can include a picture of the screen. It goes only if you tick its box, and tapping it shows all of it first. Your pet’s name is covered.',
      'Feedback can say which screen and settings you were using. You see it first, and can untick it.',
      'Menus can be System, Light or Dark, under Rooms and sound. System matches your phone, so menus may look darker than before.',
      'Help and Rooms and sound no longer cover the title on small phones.',
      'Reading aloud uses only voices stored on your phone. If it has none, the button is hidden. The recorded voice still works.'
    ] },
    { version: '1.3.0', date: 'December 30, 2026', main: 'Vote on what comes next.', items: [
      'Vote on ideas, in the grown-ups part: give a thumbs up or a thumbs down to ideas for the game. You have only a few thumbs up, so pick the ones you want most.',
      'The same screen shows what’s planned and what’s already here. The list can change every Sunday.',
      'Votes send your thumbs and a random number for your phone, so each phone counts once. No name or email.'
    ] },
    { version: '1.2.0', date: 'December 29, 2026', main: 'Feedback has a plain Comment choice.', items: [
      'Under Feedback, choose Comment when it isn’t an idea, a problem or a question.'
    ] },
    { version: '1.1.4', date: 'December 29, 2026', main: 'Smaller updates, and a warning if your phone can’t save.', items: [
      'Updates no longer download all the voices again.',
      'A warning shows if your phone can’t save. Before, you weren’t told.',
      'If a save is ever damaged, a copy is put aside and a message tells you.',
      'The feedback screen and Help now say that feedback includes a random number for your phone. It always did, and it isn’t your name or email.'
    ] },
    { version: '1.1.3', date: 'December 26, 2026', main: 'A clear message shows while the app is working.', items: [
      'Sending feedback and checking for updates show a message until they’re finished.',
      'A message covers the screen until it’s finished, so an extra tap can’t do anything by mistake. Then it tells you what happened.'
    ] },
    { version: '1.1.2', date: 'December 26, 2026', main: 'Our other apps are easier to find.', items: [
      'More of our apps is now its own choice under For grown-ups. It opens the list of all our apps.',
      'Credits is now called About this app. It still shows who made it.'
    ] },
    { version: '1.1.1', date: 'December 26, 2026', main: 'A clearer read aloud button.', items: [
      'The read aloud button is now a letter A with sound waves, so it doesn\u2019t look like a volume switch.'
    ] },
    { version: '1.1.0', date: 'December 26, 2026', main: 'Six rooms to choose from, backups and star ratings.', items: [
      'Six rooms for your pet: Sunny, Garden, Seaside, Bedtime, Snow and Fantastic. Tap the gear to pick one.',
      'Grown-ups can send feedback with a star rating, right from the game. No account, name or email needed.',
      'Grown-ups can save a backup of both pets, their hearts and presents, and bring it back on any phone.',
      'Share the game with a link or a code to scan. This is in the grown-ups part.',
      'Help for grown-ups has a search box, four text sizes, high contrast and a button that reads it aloud.',
      'Credits, with a link to all of our apps.',
      'The update message is shorter, shows which version you have, and doesn’t interrupt play.'
    ] },
    { version: '1.0.0', date: 'December 25, 2026', items: [
      'My happy pet has its own home on the web.',
      'You can put it on your phone like any other app, and it works without the internet.',
      'There is a Help menu on the home screen and the pause screen.',
      'Grown-ups can send ideas and problems from Help.',
      'From now on, a message tells you when there is an update and what is in it.'
    ] }
  ]
};
