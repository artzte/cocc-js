## Week 11 Assignment: Weather Search

In this assignment, you will build a small **Weather Search** app that ties together last week's
form events and this week's `fetch` material. The user types a place name, picks one of the matching
places, and sees its current weather.

The data comes from [Open-Meteo](https://open-meteo.com/), a free weather API that doesn't need an
API key. You'll use two of its endpoints:

1. **Geocoding search**: finds places by name, so `Bend` returns Bend, Oregon, Bend, Texas, and a
   few others, each with a latitude and longitude.
2. **Forecast**: returns the current temperature, wind speed, and a weather code for one latitude
   and longitude.

There are three ideas to watch for:

- **DOM events**: `submit` with `preventDefault()` to run the search, `click` to load a place's
  weather, and `change` when the user picks different units.
- **Healthy `fetch` habits**: check `response.ok` before reading the body, and handle errors with
  `try/catch`. Remember that `fetch` doesn't throw for a 400 or 500 response.
- **Three states besides success**: loading, empty (the search worked but nothing matched), and
  error. An empty result isn't an error, and the user should be able to tell them apart. While
  something is loading, the app ignores new searches and clicks.

My [final project](../../examples/final-project/README.md) uses the same patterns in a bigger app:
see the loading flag and class in `MainRenderer.search()` in
[`src/renderer.js`](../../examples/final-project/src/renderer.js). Look there if you get stuck.

Submit the URL of the pull request that adds your `projects/week11` project. Be sure to tag me,
**artzte**, as a reviewer on your PR.

---

### Wireframe & Target UX

```text
+-----------------------------------------------------------------------+
|  Weather Search                                                       |
|                                                                       |
|  [ Bend______________ ]  [ Search ]    Units [ °F v ]                 |
|                                                                       |
|  Bend, Oregon, United States       <- each place is a button          |
|  Bend, Texas, United States                                           |
|  Bend, England, United Kingdom                                        |
|                                                                       |
|  Bend, Oregon, United States       <- the first place loads           |
|  38.4 °F                              automatically after a search    |
|  Overcast; wind 6.2 mp/h                                              |
+-----------------------------------------------------------------------+
```

When nothing matches, the results area shows a message such as `No places found`. When a request
fails, the weather area shows an error message such as
`Something went wrong: Latitude must be in range of -90 to 90°. Given: 999.0.`

---

### Provided Fixtures

The API URLs, a table of weather code descriptions, sample responses for your tests, and a small
`fakeResponse()` test helper are in
[`examples/week11-weather-data.js`](../../examples/week11-weather-data.js). Copy that file into your
project's `src/` folder without renaming it. My starter tests below import it as
`src/week11-weather-data.js`.

```javascript
// retrieve these from the file linked above

export const SEARCH_URL = 'https://geocoding-api.open-meteo.com/v1/search'
export const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

export const weatherCodes = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  // ...
}

// sample responses for your tests: bendSearchResponse, bendForecastResponse,
// bendForecastCelsiusResponse, and these two:
export const emptySearchResponse = { generationtime_ms: 0.31 } // no `results` at all!

export const badRequestResponse = {
  error: true,
  reason: 'Latitude must be in range of -90 to 90°. Given: 999.0.',
}
```

Here is what the two requests look like. Try pasting each one into your browser's address bar to see
the real JSON:

```text
https://geocoding-api.open-meteo.com/v1/search?name=Bend&count=10&language=en&format=json

https://api.open-meteo.com/v1/forecast?latitude=44.05817&longitude=-121.31531&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph
```

To see an Open-Meteo error, change the latitude in the second URL to `999`.

---

### Requirements

1. **The Open-Meteo API module**:
   - Put the functions that talk to Open-Meteo in their own module file, separate from your
     rendering and event code.
   - Create `buildSearchUrl(search)`, which returns the geocoding search URL for a trimmed place
     name.
   - Create `buildForecastUrl(place, unit)`, which returns the forecast URL for a place's `latitude`
     and `longitude`, with `unit` (`'fahrenheit'` or `'celsius'`) as the `temperature_unit`.
   - Fill in a plain object with the query parameters and pass it to `URLSearchParams`. Its
     `toString()` method turns the object into the query string part of the URL, which a template
     string calls for you:
     ```javascript
     const params = new URLSearchParams({ name: 'Bend', count: '10' })
     const url = `${SEARCH_URL}?${params}` // ...search?name=Bend&count=10
     ```
   - Create `fetchOpenMeteo(url)`. Start from `fetchJson(url)` in the
     [Week 11 DevTools snippet](../../examples/week11-async-fetch.js):
     - It calls `fetch(url)` and returns the parsed JSON when `response.ok` is `true`.
     - When `response.ok` is `false`, it throws an `Error` whose message mentions the status (such
       as `Fetch failed: 400`).
     - Open-Meteo usually explains a failure in a JSON error body with a `reason` (see
       `badRequestResponse`). Before throwing, try to read that body and attach it to the error, for
       example as `error.details`.
     - **Handle invalid situations**: an error body isn't always JSON. A server that is down may
       send back an HTML error page instead. Your function should still throw its `Error` in that
       case.
2. **Rendering**:
   - Render the page once in `renderApp()`: a heading, a form with a text field, a **Search**
     button, and a units `<select>` (°F and °C), plus empty areas for the results and the weather.
   - **Don't rebuild the form on each event.** If you replace the text field while the user is
     typing, it loses focus after every keystroke. Instead:
     - Right after rendering the page, look up the elements you'll need later with `querySelector()`
       and keep them in variables.
     - Change those elements directly. For example, set `placesList.innerHTML` to show new results.
   - Create `buildPlaces(places)`, which returns the HTML for the list of matching places:
     - Show each place as a button. Its text is the place's name, region (`admin1`), and country.
       Some places have no region; leave out the missing part rather than showing `undefined`.
     - Give each button a `data-index="${index}"` so your click listener can find the place.
   - Create `buildForecast(place, forecast)`, which returns the HTML for the weather:
     - The selected place's name above its weather.
     - The temperature and its unit (from `current_units`), the wind speed and its unit, and a
       description of the weather code from `weatherCodes`.
     - Use a fallback such as `'Unknown conditions'` for a code that isn't in the table.
3. **Events**:
   - **`submit`** on the form: call `preventDefault()`, then search.
     - **Handle invalid situations**: when nothing matches, Open-Meteo leaves out the `results`
       property entirely. Treat that as an empty list.
     - After a successful search, load the weather for the first place automatically.
   - **`click`**: one delegated listener on the results area.
     - Find the button with `event.target.closest('button')`.
     - Convert the index with `parseInt(button.dataset.index, 10)` to look up the place, then load
       its weather.
   - **`change`** on the units `<select>`: remember the new units, and reload the selected place's
     weather in them. If no place is selected yet, only remember the units.
4. **Loading, empty, and error states**:
   - **Ignore input while loading**: while a request is running, ignore form submits, place clicks,
     and units changes.
     - Keep a `loading` variable, and return early from your listeners when it's `true`.
     - Add a `loading` class to `#app` while loading. Here is the CSS I used. It dims the app after
       a short delay, so quick requests don't flash, and blocks mouse clicks:
       ```css
       #app {
         transition: opacity 0.2s;
       }

       /* wait a moment before dimming, so quick requests don't flash */
       #app.loading {
         opacity: 0.5;
         transition-delay: 0.2s;
         pointer-events: none;
       }
       ```
     - Keep the `loading` check in your listeners even with `pointer-events: none`, because pressing
       Enter can still submit the form.
   - Show a "no places found" message when a search returns no places.
   - Show an error message when a request fails:
     - If the error has Open-Meteo's error information, show its `reason`.
     - Otherwise show the error's own message, such as `Fetch failed: 502`.
     - The app should keep working afterward: the user can search again.
   - Starting a new search clears the old results and weather.
5. **Tests**:
   - Don't let your tests call the real API. Replace `fetch` with a **stub**, a fake version that
     returns sample data, using `vi.stubGlobal('fetch', vi.fn(...))`, and undo it with
     `vi.unstubAllGlobals()` in `afterEach`. The stub returns `fakeResponse(sampleBody, status)`
     from the fixtures file.
   - Test `fetchOpenMeteo()`:
     - It calls `fetch` with the URL and returns the parsed JSON.
     - It throws for an error response, with the JSON error body attached.
     - It still throws when the error body isn't JSON.
   - Test `buildPlaces()` and `buildForecast()` with the sample responses from the fixtures file.
   - Test that a form submit and a place click call `fetch` the expected number of times, with the
     expected URLs.
   - DOM updates happen after `await`, so your test has to wait for them. Wrap the check in
     `await vi.waitFor(() => { expect(...) })`, which retries until the expectation passes.

---

### Some Helpful References

| Topic                                | Documentation                                                                                               | Usefulness in this Assignment                              |
| :----------------------------------- | :---------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------- |
| Using the Fetch API                  | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)                      | Making requests and reading the `Response`                 |
| `Response.ok`                        | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Response/ok)                                | Telling a 2xx response from an error response              |
| `async function`                     | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) | Writing `fetchOpenMeteo()` and your loading functions      |
| `try...catch`                        | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)    | Handling failed requests and error bodies that aren't JSON |
| `URLSearchParams`                    | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)                            | Building query strings from an object                      |
| `pointer-events`                     | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/pointer-events)                             | Blocking mouse clicks while loading                        |
| HTTP response status codes           | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)                          | What 200, 400, 404, and 500 mean                           |
| `change` event                       | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event)                   | Reloading the weather when the units change                |
| `Event.preventDefault()`             | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)                       | Keeping the form from reloading the page                   |
| Open-Meteo Geocoding API             | [Open-Meteo Docs](https://open-meteo.com/en/docs/geocoding-api)                                             | Search parameters and response fields                      |
| Open-Meteo Forecast API              | [Open-Meteo Docs](https://open-meteo.com/en/docs)                                                           | `current` variables and units                              |
| `vi.stubGlobal()` and `vi.waitFor()` | [Vitest Docs](https://vitest.dev/api/vi.html)                                                               | Faking `fetch` and waiting for async DOM updates in tests  |

---

### Suggested Example Tests

**NOTE: these are just starter tests from my own attempt at this project. You will likely need to
modify them to your own naming, exports, etc.** In my version, the API functions are in
`src/open-meteo-api.js`, and the page markup uses `#place` for the text field and `#places` for the
results list.

```javascript
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildForecast, buildPlaces, renderApp } from '../src/app.js'
import { buildForecastUrl, buildSearchUrl, fetchOpenMeteo } from '../src/open-meteo-api.js'
import {
  badRequestResponse,
  bendForecastResponse,
  bendSearchResponse,
  fakeResponse,
} from '../src/week11-weather-data.js'

const [bendOregon, bendTexas] = bendSearchResponse.results

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('fetchOpenMeteo', () => {
  it('fetches the URL and returns the parsed JSON', async () => {
    const fetchMock = vi.fn(async () => fakeResponse(bendSearchResponse))
    vi.stubGlobal('fetch', fetchMock)

    const result = await fetchOpenMeteo('https://example.com/search')

    expect(fetchMock).toHaveBeenCalledWith('https://example.com/search')
    expect(result).toEqual(bendSearchResponse)
  })

  it('throws with the JSON error body as details', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => fakeResponse(badRequestResponse, 400)),
    )

    const error = await fetchOpenMeteo('https://example.com').catch((e) => e)

    expect(error.message).toBe('Fetch failed: 400')
    expect(error.details).toEqual(badRequestResponse)
  })

  it('throws without details when the error body is not JSON', async () => {
    const htmlErrorPage = {
      ok: false,
      status: 502,
      json: async () => {
        throw new SyntaxError('Unexpected token <')
      },
    }
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => htmlErrorPage),
    )

    const error = await fetchOpenMeteo('https://example.com').catch((e) => e)

    expect(error.message).toBe('Fetch failed: 502')
    expect(error.details).toBeUndefined()
  })
})

describe('rendering', () => {
  it('builds one button per place', () => {
    const html = buildPlaces(bendSearchResponse.results)

    expect(html.match(/<li>/g).length).toBe(3)
    expect(html).toContain('data-index="1"')
    expect(html).toContain('Bend, Oregon, United States')
  })

  it('leaves out a missing region', () => {
    const html = buildPlaces([{ name: 'Null Island', country: 'Nowhere' }])

    expect(html).toContain('Null Island, Nowhere')
  })

  it('builds the forecast', () => {
    const html = buildForecast(bendOregon, bendForecastResponse)

    expect(html).toContain('Bend, Oregon, United States')
    expect(html).toContain('38.4 °F')
    expect(html, 'weather code 3').toContain('Overcast')
    expect(html).toContain('6.2 mp/h')
  })
})

describe('events', () => {
  let fetchMock

  async function searchFor(text) {
    document.querySelector('#place').value = text
    document.querySelector('button[type="submit"]').click()
    await waitForLoaded()
  }

  async function waitForLoaded() {
    await vi.waitFor(() => {
      expect(document.querySelector('#app').classList.contains('loading')).toBe(false)
    })
  }

  beforeEach(() => {
    fetchMock = vi.fn(async (url) =>
      fakeResponse(url.includes('geocoding') ? bendSearchResponse : bendForecastResponse),
    )
    vi.stubGlobal('fetch', fetchMock)
    renderApp()
  })

  it('submit searches, then loads the first place', async () => {
    await searchFor('Bend')

    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(fetchMock).toHaveBeenNthCalledWith(1, buildSearchUrl('Bend'))
    expect(fetchMock).toHaveBeenNthCalledWith(2, buildForecastUrl(bendOregon, 'fahrenheit'))
  })

  it('clicking a place loads its forecast', async () => {
    await searchFor('Bend')

    document.querySelectorAll('#places button')[1].click()
    await waitForLoaded()

    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(fetchMock).toHaveBeenNthCalledWith(3, buildForecastUrl(bendTexas, 'fahrenheit'))
  })
})
```

---

### Steps to Complete & Submit

1. **Check out your `main` branch and pull latest changes**:
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Create a `week11` branch**:
   ```bash
   git checkout -b week11
   ```
3. **Run the `mpf.sh` script to create your `week11` project**:
   ```bash
   scripts/mpf.sh week11
   ```
4. **Stage, commit, and push the generated project files**:
   ```bash
   git add projects/week11
   git commit -m "feat(week11): scaffold week11 project workspace"
   git push -u origin week11
   ```
5. **Work on the exercise**:
   - Navigate to `projects/week11` and install dependencies:
     ```bash
     cd projects/week11
     npm install
     ```
   - Copy [`examples/week11-weather-data.js`](../../examples/week11-weather-data.js) into your
     project's `src/` folder.
   - Implement `buildSearchUrl`, `buildForecastUrl`, and `fetchOpenMeteo` in their own module, then
     `buildPlaces`, `buildForecast`, and `renderApp`.
   - Write your tests.
6. **Commit updates, verify everything is working, and push fixes**:
   - Preview your application in the browser:
     ```bash
     npm start
     ```
   - Run tests and linter to verify your code:
     ```bash
     npm test
     npm run lint
     ```
   - Clean up your formatting:
     ```bash
     npm run format
     ```
   - Stage, commit, and push your changes.
7. **Open a Pull Request**: Open a pull request on GitHub comparing `week11` against `main`, and
   request **artzte** as a reviewer.
8. **Submit on Canvas**: Copy the URL of your PR, paste it into the Canvas assignment submission
   box, and submit it.
9. **Deadline**: This programming assignment is due by **Monday, December 7, 2026 at 11:59 PM** (the
   Monday following Week 11).
