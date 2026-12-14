import axios from 'axios';

const API_URL = 'https://quoteslate.vercel.app/api';

export type Quote = {
    text: string;
    author: string;
    tags: string[];
};

// Backup quotes used when the internet or the API is not available (see TODO 19).
const LOCAL_QUOTES: Quote[] = [
    { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', tags: ['motivation', 'work'] },
    { text: 'The journey of a thousand miles begins with a single step.', author: 'Lao Tzu', tags: ['wisdom', 'life'] },
    { text: 'Well done is better than well said.', author: 'Benjamin Franklin', tags: ['wisdom', 'success'] },
    { text: 'It always seems impossible until it is done.', author: 'Nelson Mandela', tags: ['motivation', 'courage'] },
    { text: 'The unexamined life is not worth living.', author: 'Socrates', tags: ['wisdom', 'philosophy'] },
    { text: 'I think, therefore I am.', author: 'René Descartes', tags: ['philosophy', 'wisdom'] },
    { text: 'Do what you can, with what you have, where you are.', author: 'Theodore Roosevelt', tags: ['motivation', 'life'] },
    { text: 'The only thing we have to fear is fear itself.', author: 'Franklin D. Roosevelt', tags: ['courage'] },
    { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein', tags: ['motivation', 'wisdom'] },
    { text: 'Knowing yourself is the beginning of all wisdom.', author: 'Aristotle', tags: ['wisdom', 'philosophy'] },
    { text: 'Happiness depends upon ourselves.', author: 'Aristotle', tags: ['happiness', 'philosophy'] },
    { text: 'No one can make you feel inferior without your consent.', author: 'Eleanor Roosevelt', tags: ['courage', 'life'] },
    { text: 'Life is what happens when you are busy making other plans.', author: 'John Lennon', tags: ['life'] },
    { text: 'You miss 100% of the shots you do not take.', author: 'Wayne Gretzky', tags: ['success', 'motivation'] },
    { text: 'The best way to predict the future is to invent it.', author: 'Alan Kay', tags: ['technology', 'success'] },
    { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds', tags: ['technology'] },
    { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson', tags: ['technology', 'wisdom'] },
    { text: 'Stay hungry, stay foolish.', author: 'Steve Jobs', tags: ['motivation', 'life'] },
    { text: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin', tags: ['education', 'wisdom'] },
    { text: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela', tags: ['education', 'motivation'] },
];

// Picks a random backup quote, matching the selected tag when possible.
const getLocalQuote = (selectedTag: string | null): Quote => {
    const matching = selectedTag
        ? LOCAL_QUOTES.filter((q) => q.tags.includes(selectedTag))
        : LOCAL_QUOTES;
    const pool = matching.length > 0 ? matching : LOCAL_QUOTES;
    return pool[Math.floor(Math.random() * pool.length)];
};

export const getRandomQuote = async (selectedTag: string | null = null) => {
    // TODO 17 [Dynamic Endpoint Interpolation]: Formulate the dynamic target endpoint string URL.
    // If a truthy 'selectedTag' value is provided, append '?tags=[selectedTag]' to the base random path URL.
    // Example Target: 'https://vercel.app/quotes/random?tags=wisdom'
    const endpoint = selectedTag
        ? `${API_URL}/quotes/random?tags=${encodeURIComponent(selectedTag)}`
        : `${API_URL}/quotes/random`;

    try {
        // TODO 18 [Asynchronous Request Handling]:
        // a. Execute an asynchronous GET network request using Axios targeting your calculated endpoint URL.
        // b. Extract the 'quote', 'author', and 'tags' properties from the resulting payload object.
        // c. Return a clean object structured with uniform mapping matching: { text: [extracted quote text], author, tags }
        const response = await axios.get(endpoint);
        const { quote, author, tags } = response.data;
        return { text: quote, author, tags };
    } catch {
        // TODO 19 [Resilient System Fallbacks]: Return a hardcoded fallback quote object
        // with custom placeholder messages if an unexpected API or network timeout exception is encountered.
        return getLocalQuote(selectedTag);
    }
};

export const getTags = async () => {
    // TODO 20 [Asynchronous List Retrieval]:
    // Fetch global category strings from the API endpoint path `${API_URL}/tags` using Axios.
    // Return the response data array on success, or return an empty array fallback inside the catch safety layer.
    try {
        const response = await axios.get(`${API_URL}/tags`);
        return response.data;
    } catch {
        return [];
    }
};