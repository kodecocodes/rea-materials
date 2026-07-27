# Corrupt-Storage Test Fixture

Chapter 12's loaders must survive broken or hostile localStorage.
To plant corrupted data, open the running Learning Tracker, open
the browser console and paste the contents of
`plant-corrupt-storage.js`, then reload the page.

Expected result: the app starts normally instead of crashing —
default favorites, and a learning plan holding only the single
valid entry (React Basics, Completed). The loaders discard
anything that fails JSON parsing or shape validation and salvage
what passes.
