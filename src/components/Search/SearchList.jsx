import { useState } from "react"

const SearchList = ({names}) => {
    console.log(names)
    const [query, setQuery] = useState("")
    const filtered = names.filter(eachName => eachName.toLowerCase().includes(query.toLowerCase())
    )

    const highlight = name => {
        const parts = name.split(
            new RegExp(`${query}`, "gi")
        )

        return parts.map((p, i) =>
            p.toLowerCase() === query.toLowerCase() ? (
                <b key={i} className="bg-yellow-200">{p}</b>
            ) : (
                <span key={i}>{p}</span>
            )
        )
    }

    return (
        <div>
            <input className="border p-2 w-full mb-2" placeholder="Search" value={query} onChange={event => setQuery(event.target.value)} />
            <p>Results: {filtered.length}</p>
            <ul>
                {filtered.map((n, i) =>
                    <li key={i}>{highlight(n)}</li>
                )}
            </ul>
        </div>
    )
}

export default SearchList