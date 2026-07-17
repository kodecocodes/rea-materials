# Corrupt-Storage Test Fixture

Chapter 12's loaders must survive broken or hostile localStorage.
To plant corrupted data, open the running Learning Tracker, open
the browser console and paste the contents of
`plant-corrupt-storage.js`, then reload the page.

Expected result: the app starts normally — default favorites, an
empty learning plan — instead of crashing. The loaders discard
anything that fails JSON parsing or shape validation.
