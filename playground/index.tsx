import { useState } from 'react'
import * as ReactDOM from 'react-dom/client'
import { generateGradient, getMatchingPosts } from '#shared/blog-posts'

function App() {
	const [query, setQuery] = useState('')
	console.log("query =", query)

	// 🐨 make a function called handleCheck that accepts a "tag" string and a "checked" boolean
	// 🐨 By calling setQuery, add the tag to the query if checked and remove it if not
	// function handleCheck (tag: string, checked: boolean) {
	// 	if (checked == true) {
	// 		setQuery(query + ' ' + tag);
	// 	} else {
	// 		setQuery(query.replace(tag, '').trim());
	// 	}
	// }
	
	function handleCheck(tag: string, checked: boolean) {
		const words = query.split(' ')
		console.log("words = ", words)
		
		const newWords = checked ? [...words, tag] : words.filter(w => w !== tag)
		console.log("newWords = ", newWords)

		const newWordsFiltered: string[] = newWords.filter(n => Boolean(n));
		console.log("newWordsFiltered = ", newWordsFiltered)

		const newQuery = newWordsFiltered.join(' ').trim();
		console.log("newQuery = ", newQuery)

		setQuery(newQuery)
	}

	return (
		<div className="app">
			<form>
				<div>
					<label htmlFor="searchInput">Search:</label>
					<input
						id="searchInput"
						name="query"
						type="search"
						// 🐨 set the value prop to query
						value={query}
						onChange={e => setQuery(e.currentTarget.value)}
					/>
				</div>
				<div>
					<label>
						<input
							type="checkbox"
							// 🐨 add an onChange to call handleCheck with dog and event.currentTarget.checked
							onChange={(event) => handleCheck('dog', event.currentTarget.checked)}
						/>{' '}
						🐶 dog
					</label>
					<label>
						<input
							type="checkbox"
							// 🐨 add an onChange to call handleCheck with cat and event.currentTarget.checked
							onChange={(event) => handleCheck('cat', event.currentTarget.checked)}
						/>{' '}
						🐱 cat
					</label>
					<label>
						<input
							type="checkbox"
							// 🐨 add an onChange to call handleCheck with caterpillar and event.currentTarget.checked
							onChange={(event) => handleCheck('caterpillar', event.currentTarget.checked)}
						/>{' '}
						🐛 caterpillar
					</label>
				</div>
				<button type="submit">Submit</button>
			</form>
			<MatchingPosts query={query} />
		</div>
	)
}

function MatchingPosts({ query }: { query: string }) {
	const matchingPosts = getMatchingPosts(query)

	return (
		<ul className="post-list">
			{matchingPosts.map(post => (
				<li key={post.id}>
					<div
						className="post-image"
						style={{ background: generateGradient(post.id) }}
					/>
					<a
						href={post.id}
						onClick={event => {
							event.preventDefault()
							alert(`Great! Let's go to ${post.id}!`)
						}}
					>
						<h2>{post.title}</h2>
						<p>{post.description}</p>
					</a>
				</li>
			))}
		</ul>
	)
}

const rootEl = document.createElement('div')
document.body.append(rootEl)
ReactDOM.createRoot(rootEl).render(<App />)
