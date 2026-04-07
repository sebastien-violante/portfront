import { getAllTrainings } from "../utils/trainings"
import { useState, useEffect } from "react"

export default function useTrainings() {
    const [trainings, setTrainings] = useState([])
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getAllTrainings()
                setTrainings(data)
            } catch (error) {
                setError(error)
            }
        }
        fetchData()
    }, [])
    return { trainings, error}
}
