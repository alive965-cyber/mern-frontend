import { useState, useEffect } from "react";
import "../App.css";
import Header from "./Header";
import RoomCard from "./RoomCard";
import FoodCard from "./FoodCard";
import ActivityCard from "./ActivityCard";
import API_URL from "../config";

function Home() {
    const [tab, setTab] = useState("rooms");
    const [rooms, setRooms] = useState([]);
    const [foods, setFoods] = useState([]);
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/api/rooms`)
            .then((res) => res.json())
            .then((data) => setRooms(data))
            .catch((err) => console.error("Error fetching rooms:", err));

        fetch(`${API_URL}/api/foods`)
            .then((res) => res.json())
            .then((data) => setFoods(data))
            .catch((err) => console.error("Error fetching foods:", err));

        fetch(`${API_URL}/api/activities`)
            .then((res) => res.json())
            .then((data) => setActivities(data))
            .catch((err) => console.error("Error fetching activities:", err));
    }, []);

    return (
        <div className="app">
            <Header />
            <div className="hero">
                <h1>Sunny Grove Hotel</h1>
                <p>Comfort · Cuisine · Experiences — find your perfect stay</p>
            </div>

            <div className="tabs">
                <button className={tab === "rooms" ? "active" : ""} onClick={() => setTab("rooms")}>
                    Rooms
                </button>
                <button className={tab === "food" ? "active" : ""} onClick={() => setTab("food")}>
                    Food
                </button>
                <button
                    className={tab === "activities" ? "active" : ""}
                    onClick={() => setTab("activities")}
                >
                    Activities
                </button>
            </div>

            <main className="content">
                {tab === "rooms" && (
                    <section className="grid">
                        {rooms.map((r) => <RoomCard key={r.id} room={r} />)}
                    </section>
                )}

                {tab === "food" && (
                    <section className="grid">
                        {foods.map((f) => <FoodCard key={f.id} food={f} />)}
                    </section>
                )}

                {tab === "activities" && (
                    <section className="grid">
                        {activities.map((a) => <ActivityCard key={a.id} activity={a} />)}
                    </section>
                )}
            </main>

            <footer className="footer">
                <p>© {new Date().getFullYear()} Sunny Grove Hotel — Contact: (555) 123-4567</p>
            </footer>
        </div>
    );
}

export default Home;
