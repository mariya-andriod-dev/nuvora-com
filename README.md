# Mariya AI — starter app

A React/Vite browser prototype for a South African multilingual AI companion. It uses the supplied/generated Mariya portrait in a white T-shirt.

## What is included

- Dark, polished landing page and chat interface.
- Mariya avatar.
- Language selector for South Africa's 11 spoken official languages plus South African Sign Language (SASL).
- Browser speech recognition and speech synthesis where the browser/device provides a compatible voice.
- Express backend that calls the OpenAI Responses API after you add your own API key.
- SASL is explicitly treated as a visual language; signed video/avatar translation is not implemented in this starter.

## Requirements

- Node.js 20 or newer
- An OpenAI API key for AI replies
- Chrome or another browser with Web Speech API support for microphone input

## Run locally

1. Extract the ZIP.
2. Open a terminal in the `mariya-ai-starter` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add your API key to `.env` as `OPENAI_API_KEY=...`.
6. In terminal 1, run `npm run server`.
7. In terminal 2, run `npm run dev`.
8. Open the local URL printed by Vite (usually http://localhost:5173).

Do not put your API key in frontend code or commit `.env` to GitHub.

## Important language limitations

The interface offers all 12 official languages, but this does not mean every browser has speech recognition or a natural voice for every language. Web Speech voice availability depends on the operating system, browser and installed voices. The AI model may also vary in fluency across languages. Test with native speakers and add a dedicated speech provider with verified language/voice coverage before launch.

South African Sign Language is not spoken. A real SASL experience needs signed video, a qualified human interpreter workflow, or a validated signing avatar built with Deaf-community participation. This starter shows an explanatory placeholder only.

## Before public launch

Add user accounts, consent and privacy notices, secure image upload/storage, data deletion, rate limits, abuse reporting, monitoring, accessibility testing, native-speaker language review, and a paid speech provider if the browser voices are insufficient. This starter is a prototype, not a production-ready clone of Nuance Labs.
