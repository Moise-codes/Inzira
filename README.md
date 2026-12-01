# Inzira

Inzira is a Rwanda-focused trip, mileage and expense logger. It records journeys with GPS, shows them on a map, calculates distance, and keeps a manual logbook for places Google does not know well.

## Setup

1. Install dependencies:

   ```bash
   yarn install
   # or
   npm install
   ```

2. Add your Google Maps key:

   ```bash
   cp .env.example .env.local
   # edit .env.local
   EXPO_PUBLIC_GOOGLE_MAPS_APIKEY=your_real_key_here
   ```

   - For prototyping without a credit card, Google offers a Maps Demo Key: https://mapsplatform.google.com/maps-demo-key/
   - The demo key requires a personal Google account, has daily limits, and is intended for testing/prototyping only.
   - This app uses Google Maps, Places autocomplete, Distance Matrix and Directions. Some of those may require a standard Google Cloud API key with billing enabled for production.
   - Never commit `.env.local`; it is ignored by git.

3. Run the app:

   ```bash
   yarn start
   ```

4. Build with EAS:

   ```bash
   npm install -g eas-cli
   eas login
   eas build:configure
   eas build --profile preview --platform android    # APK for testing
   eas build --profile production --platform android # AAB for Play Store
   ```

## Amabwiriza mu Kinyarwanda

- Andika `EXPO_PUBLIC_GOOGLE_MAPS_APIKEY` muri `.env.local`.
- Shyiramo dependencies ukoresheje `yarn install` cyangwa `npm install`.
- Tangiza app ukoresheje `yarn start`.
- Kora APK/AAB na EAS commands shown above.

## Store checklist

- Android package: `rw.inzira.app`
- iOS bundle identifier: `rw.inzira.app`
- Location permission descriptions are configured in `app.json`.
- Before release, add a privacy policy plus Play Store data safety and App Store privacy nutrition labels.

## Notes

- Google Maps coverage is best in Kigali and main towns; rural villages may need manual logging.
- Background location must be tested on real Android/iOS devices before store release.
- For development without Google billing, OpenStreetMap-based maps/routing can be an alternative, but production use must follow each provider's terms.
