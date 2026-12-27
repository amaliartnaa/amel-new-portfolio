import type { ProjectStory } from '@/data/project-stories';

// Facts come from the FP-Teknologi-Berkembang repository. Snippets are trimmed,
// and their comments are translated from Indonesian. The screenshots show the
// real app code running with sample notes.
export const sicatatStory: ProjectStory = {
  slug: 'sicatat',
  intro:
    'Lecture notes have a habit of ending up everywhere: a photo here, a PDF there, a reminder in another app. SiCatat is the mobile app my team built to keep them in one place.',
  context: 'Team of five · Emerging Technology course, ITS',
  scope: 'Mobile app, login, cloud database & reminders',
  focus: 'Flutter · Firebase · Local notifications',
  featuredTech: [
    'Flutter',
    'Dart',
    'Firebase Authentication',
    'Cloud Firestore',
  ],
  processTitle: 'How the app came together',
  decisionsTitle: 'The choices behind the app',
  galleryTitle: 'A few more screens',
  takeawaysTitle: 'What I learned, and what I would improve',
  overview: [
    'SiCatat was the final project for the Emerging Technology course, built by a team of five in May and June 2025. The name plays with “catat”, the Indonesian word for taking notes, so it is a bit like calling the app “the note taker”.',
    'You can write a note, give it a tag such as Math or Physics, attach photos and documents, and ask the app to remind you about it. Notes can be searched, filtered, archived, or moved to the trash, and each account only opens its own notes.',
    'The app is written in Dart with Flutter, a framework that builds apps for different devices from one codebase. We focused on Android. Firebase takes care of the two things a notes app cannot do without: knowing who you are, and keeping what you wrote.',
  ],
  process: [
    {
      title: 'Start from something small',
      body: 'We did not begin with an empty folder. The starting point was a simple notes app called College Notes, which could add, edit, and sort notes. From there, we listed what a student would still miss: an account, a place to store notes online, reminders, attachments, and a way to clean up without losing anything.',
    },
    {
      title: 'Meet the backend: Firebase',
      body: 'Most apps need a backend, the part that works behind the screen: it checks who is logging in and looks after the data. Usually, that means writing a server and keeping it running. We used Firebase instead, a ready-made backend from Google, and picked two of its services. Firebase Authentication handles accounts, and Cloud Firestore stores the notes. To connect the app, we registered it in a Firebase project. The FlutterFire tool then generated a settings file that tells the app which project it belongs to. After that, Firebase has to wake up before anything else in the app.',
      snippets: [
        {
          title: 'Firebase starts before the first screen',
          language: 'dart',
          code: `void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp(
    options: DefaultFirebaseOptions.currentPlatform,
  );
  await NotificationService().init();
  runApp(const MyApp());
}`,
        },
      ],
    },
    {
      title: 'Give everyone their own account',
      body: 'A notes app is personal, so the first new thing was a door. When the app starts, an opening screen shows the SiCatat logo for two seconds, then the login page appears. New users register with a name, an email, and a password, then log in. Firebase Authentication creates the account and checks the password, so we never had to store one ourselves. Every account also receives a unique ID, called a UID, and that ID decides which notes the app opens. When something goes wrong, such as a wrong password or an email that is already used, the app explains it in plain Indonesian.',
      images: [
        {
          src: '/images/projects/stories/sicatat-welcome.webp',
          alt: 'SiCatat opening screen with its logo, the register screen filled in with a sample name and email, and the login screen',
          caption:
            'The opening screen, the register page filled in with a made-up account, and the login page.',
          width: 1600,
          height: 900,
        },
        {
          src: '/images/projects/stories/sicatat-auth-console.png',
          alt: 'Firebase Authentication page showing Email/Password as an enabled sign-in method',
          caption:
            'On the Firebase side, Email/Password is the one sign-in method we turned on.',
          width: 964,
          height: 530,
        },
        {
          src: '/images/projects/stories/sicatat-auth-users.png',
          alt: 'List of registered users in Firebase Authentication, with every email and UID covered',
          caption:
            'Some of the accounts registered in SiCatat, including the ones used for testing. I covered every email and UID.',
          width: 708,
          height: 526,
        },
      ],
      snippets: [
        {
          title: 'Creating an account, then saving the name',
          language: 'dart',
          code: `try {
  await FirebaseAuth.instance.createUserWithEmailAndPassword(
    email: email,
    password: password,
  );
  await FirebaseAuth.instance.currentUser?.updateDisplayName(name);
  // Go to the login page
} on FirebaseAuthException catch (e) {
  String message = 'Registrasi gagal.'; // "Registration failed."
  if (e.code == 'email-already-in-use') {
    message = 'Email sudah terdaftar'; // "Email is already registered"
  } else if (e.code == 'weak-password') {
    // "Password needs at least 6 characters"
    message = 'Password minimal mengandung 6 karakter';
  }
  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text(message)),
  );
}`,
        },
        {
          title: 'Logging in, and explaining what went wrong',
          language: 'dart',
          code: `try {
  await FirebaseAuth.instance.signInWithEmailAndPassword(
    email: email,
    password: password,
  );
  // Open the home page
} on FirebaseAuthException catch (e) {
  if (e.code == 'invalid-credential') {
    // "Wrong email or password."
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Email atau password salah.')),
    );
  }
}`,
        },
      ],
    },
    {
      title: 'Decide what a note is made of',
      body: 'On the screen, a note looks like a title and some text. In the code, it carries more: a subtitle, a tag, the time it was created and last edited, whether it is archived or in the trash, an optional reminder, and a list of attachments. The app turns all of that into a simple map before saving, and turns it back into a note when reading.',
      snippets: [
        {
          title: 'The shape of a note',
          language: 'dart',
          code: `class Note {
  String id;
  String title;
  String subtitle;
  String content;
  String tag;
  DateTime createdAt;
  DateTime updatedAt;
  bool isArchived;
  bool isTrashed;
  DateTime? reminder;
  List<String>? imagePaths;
  List<String>? otherFilePaths;
  String userId;
}`,
        },
      ],
      result:
        'The question marks mean “this may be empty”. Not every note needs a reminder or a photo.',
    },
    {
      title: 'Give every user a folder in the cloud',
      body: 'Cloud Firestore does not store data in tables with rows and columns, like Excel or SQL. It works more like folders and files. There is a collection called users, each account has its own place inside it, and the notes of that account live there. To find the right place, the app uses the UID from the login. This is where the two Firebase services meet.',
      images: [
        {
          src: '/images/projects/stories/sicatat-firestore-console.webp',
          alt: 'Firebase Console showing one user, their notes collection, and the fields of one note, with IDs and note text covered',
          caption:
            'Our database in Firebase Console: a user, their notes, and the fields inside one note. I covered the IDs and the text of the note.',
          width: 964,
          height: 664,
        },
      ],
      snippets: [
        {
          title: 'The path to one user’s notes',
          language: 'dart',
          code: `CollectionReference<Map<String, dynamic>> get _userNotesCollection {
  final uid = FirebaseAuth.instance.currentUser!.uid;
  return _db.collection('users').doc(uid).collection('notes');
}`,
        },
      ],
    },
    {
      title: 'Lock every folder',
      body: 'Separate folders are not enough if anyone can open them. Firestore has Security Rules, a list of who may do what, and Firebase checks it on its side for every request from the app. Our rules say that you must be logged in, and that your UID must match the name of the folder. Without both, the notes cannot be read, changed, or deleted. A new note must also carry the UID of the person who writes it.',
      images: [
        {
          src: '/images/projects/stories/sicatat-firestore-rules.webp',
          alt: 'Security Rules of SiCatat in Firebase Console, allowing access only when the logged-in UID matches the user folder',
          caption:
            'The Security Rules of SiCatat. The comments are in Indonesian and explain the same two checks.',
          width: 964,
          height: 480,
        },
      ],
    },
    {
      title: 'Add, change, and delete',
      body: 'Every change to a note goes through one small file, FirestoreService. The pages do not need to know how Firestore works. They just ask the service to add, update, or delete a note. When a new note is saved, Firestore creates its ID and sends it back, and the app later uses that ID for the reminder.',
      snippets: [
        {
          title: 'Three short functions behind every button',
          language: 'dart',
          code: `Future<DocumentReference> addNote(Note note) {
  return _userNotesCollection.add(note.toMap());
}

Future<void> updateNote(Note note) {
  return _userNotesCollection.doc(note.id).update(note.toMap());
}

Future<void> deleteNote(String noteId) {
  return _userNotesCollection.doc(noteId).delete();
}`,
        },
      ],
    },
    {
      title: 'Let the list update itself',
      body: 'The app has no refresh button, because it does not need one. Instead of asking Firestore for the notes once, the home page keeps listening to them. Whenever a note is added, edited, or removed, Firestore sends the news and the page draws the list again. The archive, trash, statistics, and reminder pages listen in the same way, so they always agree with each other.',
      snippets: [
        {
          title: 'Listening to the notes, not just reading them',
          language: 'dart',
          code: `StreamBuilder<QuerySnapshot>(
  stream: FirebaseFirestore.instance
      .collection('users')
      .doc(FirebaseAuth.instance.currentUser!.uid)
      .collection('notes')
      .snapshots(),
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const Center(child: CircularProgressIndicator());
    }
    // Turn each document into a Note, then draw the list
  },
)`,
        },
      ],
    },
    {
      title: 'Make notes easy to find',
      body: 'Writing notes is easy. Finding the right one the night before an exam is harder. The home page can search titles and subtitles, filter by tag, and sort by the newest or oldest edit. Each tag also gets its own color, so you can recognize a subject before reading it. Nobody picks the color: the app calculates it from the name of the tag, so the same tag always looks the same.',
      images: [
        {
          src: '/images/projects/stories/sicatat-find.webp',
          alt: 'SiCatat home page with colored note cards, next to the tag filter with All, Math, Physics, and Chemistry',
          caption: 'The home page, and the filter that opens from the bottom.',
          width: 1600,
          height: 900,
        },
      ],
      snippets: [
        {
          title: 'Turning the name of a tag into a color',
          language: 'dart',
          code: `Color _getColorForTag(String tag) {
  final hash = tag.hashCode;
  return Colors.primaries[hash % Colors.primaries.length];
}`,
        },
      ],
    },
    {
      title: 'Attach photos and documents',
      body: 'Some notes are not text. It can be a photo of the whiteboard, or slides from the lecturer. From the paperclip button, you can take a picture, choose one from the gallery, or pick a document such as a PDF, Word, or PowerPoint file. The app then copies the file into its own storage, so the attachment stays even if the original is deleted. Tapping a photo in the editor opens it in full screen.',
      images: [
        {
          src: '/images/projects/stories/sicatat-attachments.webp',
          alt: 'SiCatat note editor, next to a dialog with three choices: camera, media files, and other files',
          caption:
            'The editor, and the three ways to add an attachment: camera, gallery, or another file.',
          width: 1600,
          height: 900,
        },
      ],
      snippets: [
        {
          title: 'Copying a photo into the app’s own storage',
          language: 'dart',
          code: `final XFile? pickedFile = await picker.pickImage(source: source);
if (!mounted || pickedFile == null) return;

final appDocDir = await getApplicationDocumentsDirectory();
final String fileName = p.basename(pickedFile.path);
final String newPath = p.join(appDocDir.path, fileName);

final File newImage = await File(pickedFile.path).copy(newPath);
setState(() {
  _imagePaths.add(newImage.path);
});`,
        },
      ],
    },
    {
      title: 'Remind people at the right time',
      body: 'A note about a deadline is only useful if you remember to open it. You can pick a date and time for a note, and the app schedules a notification on the phone for that moment. All upcoming reminders are also listed in one place, starting with the nearest. If you remove the reminder or move the note to the trash, the notification is cancelled too.',
      images: [
        {
          src: '/images/projects/stories/sicatat-reminders.webp',
          alt: 'SiCatat reminder page set for Sunday at 7 PM, next to the Reminder Center with three upcoming reminders',
          caption:
            'Setting a reminder, and the Reminder Center with everything that is coming up.',
          width: 1600,
          height: 900,
        },
      ],
      snippets: [
        {
          title: 'Schedule a notification, or cancel the old one',
          language: 'dart',
          code: `final int notificationId = finalNoteId.hashCode;

if (_reminder != null &&
    tz.TZDateTime.from(_reminder!, tz.local)
        .isAfter(tz.TZDateTime.now(tz.local))) {
  NotificationService().scheduleNotification(
    notificationId,
    "Pengingat: \${note.title}", // "Reminder: ..."
    note.subtitle.isNotEmpty ? note.subtitle : note.content,
    _reminder!,
  );
} else {
  NotificationService().cancelNotification(notificationId);
}`,
        },
      ],
      result:
        'The notification number comes from the note’s ID, so the app always knows which reminder belongs to which note.',
    },
    {
      title: 'Let people change their mind',
      body: 'Deleting by accident is a terrible feeling, so nothing disappears right away. Swipe a note to the right and it goes to the trash. Swipe it to the left and it goes to the archive. Both are only a mark on the note, which means it can be brought back. A note is truly deleted only when someone chooses to delete it permanently or empties the trash.',
      snippets: [
        {
          title: 'One swipe, two directions',
          language: 'dart',
          code: `onDismissed: (direction) {
  if (direction == DismissDirection.endToStart) {
    _archiveNote(note);
  } else {
    _moveToTrash(note);
  }
},`,
        },
      ],
    },
  ],
  decisions: [
    {
      title: 'Use Firebase instead of building a backend',
      body: 'We had about a month and five people. With Firebase, the login and the database were ready to use, so our time could go to the app itself. The price is that the app depends on a service we do not control.',
    },
    {
      title: 'Mark notes as deleted before deleting them',
      body: 'Archive and trash are two yes-or-no marks on the same note. It needs no second database, and restoring a note is as simple as turning the mark off.',
    },
    {
      title: 'Keep attachments on the phone',
      body: 'Text goes to the cloud, while photos and documents stay on the device. It kept the app simple and free of file storage costs. It also has a clear limit, which I explain below.',
    },
  ],
  gallery: [
    {
      src: '/images/projects/stories/sicatat-login.webp',
      alt: 'SiCatat login screen, next to the app menu with Home, Reminder Center, Archive, Trash, Statistics, and Settings',
      caption:
        'The login page, and the menu that connects every part of the app.',
      width: 1600,
      height: 900,
    },
    {
      src: '/images/projects/stories/sicatat-dark.webp',
      alt: 'SiCatat settings page with a dark mode switch, next to the home page in dark mode',
      caption:
        'The settings page, and the home page in dark mode. The reminder times are too dark to read comfortably there, something we should have caught.',
      width: 1600,
      height: 900,
    },
  ],
  takeaways: [
    'A notes app sounds like a beginner project, until you count the small decisions. What happens to a reminder when its note is deleted? What if the photo is removed from the gallery? Most of the work was in questions like these, not in saving text.',
    'Going back to the code for this page, I also found things we missed. An attachment opens only on the phone that added it, because the cloud stores its location and not the file. The app asks you to log in again every time it starts, even though Firebase still remembers you. The Android setup for scheduled notifications is also missing a part that the notification package asks for, so a reminder may not appear. And the only automatic test was written for the older version of the app.',
    'The screenshots here are new. I ran the real app code again with sample notes, because I did not keep any pictures from 2025.',
  ],
  nextSteps: [
    'Upload attachments to cloud storage, so they follow the account to a new phone.',
    'Keep people logged in, and sign them out of Firebase properly when they choose Logout.',
    'Complete the Android notification setup, then test reminders on a real phone.',
    'Search the content of a note too, not only its title and subtitle.',
    'Fix the reminder color in dark mode, and use one language across the app instead of mixing Indonesian and English.',
  ],
};
