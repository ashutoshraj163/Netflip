# Task: Fix Browse Page (Add Category Filtering and Sample Movies)

## Steps to Complete:

- [x] Edit server/models/Movie.js: Add 'category' field to the schema.
- [x] Edit server/index.js: Update seedMovies function to clear existing movies and seed multiple sample movies with different categories (trending, popular, action, comedy, drama, horror).
- [x] Edit server/index.js: Update /api/movies endpoint to filter movies by category query parameter if provided.
- [x] Edit server/index.js: Update /api/movies/featured endpoint to return a movie from the 'trending' category or fallback.
- [x] Restart the server to apply changes and reseed the database.
- [x] Test the browse page: Use browser_action to launch browser, register/login, navigate to /browse, verify unique movies in each row, hero section works, no console errors.
- [x] Update TODO.md with completion status after each step.

# Task: Fix Browse Page UI (Netflix Clone - Alignment, Images, Positioning)

## Steps to Complete:

- [ ] Edit server/index.js: Update seedMovies to use unique valid Cloudinary sample thumbnailIds for each movie (e.g., trending: 'samples/landscapes/beach-boat', popular: 'samples/cityscapes/paris', etc.).
- [ ] Edit src/App.css: Add Netflix-clone styles for .homescreen, .movie-rows (gradient, -mt-40), .row-movies (horizontal scroll, hidden scrollbar), .movie-row--large, .row-title, card sizing, object-fit: cover.
- [ ] Edit src/components/HomeScreen.jsx: Import and add <Header /> component for navigation bar.
- [ ] Restart server to reseed with valid thumbnails.
- [ ] Test: Launch browser, login, /browse - verify images load, horizontal scrolling rows, hero overlap, header visible, hover effects, no 404s, Netflix-like alignment.
- [ ] Update TODO.md with completion status after each step.
