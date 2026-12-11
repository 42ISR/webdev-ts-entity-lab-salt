import { EntityCard } from "./components/EntityCard"
import "./App.css"
import { useEffect,useState } from "react"
import { api } from "./api/api"
import type { IAnime } from "./types"

export default function App() {
    const [animes, setAnimes] = useState<IAnime[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<null | string>(null)
    useEffect(() => {
        const load = async () => {
            setError(null)
            setIsLoading(true)
            try {
                const res = await api.getAnime()
                setAnimes(res.data)
                
            } catch (error) {
                console.error(error)
                setError("Что-то пошло не так")
            } finally {
                setIsLoading(false)
            }
        }
        load()
    }, [])
    return (
        <div className="layout">
            <header className="top">
                <h1>Мои сущности</h1>
                <span className="pill">Количество</span>
            </header>

            <main>
                {error && <p className="error">Ошибка: {error}</p>}
                <p className="hint">Загрузка…</p>
                <p className="hint">Добавьте сущность</p>
                <div className="grid">
                    {animes.map(() =>(
                        <EntityCard />
                    ))}
                </div>
            </main>
        </div>
    )
}
