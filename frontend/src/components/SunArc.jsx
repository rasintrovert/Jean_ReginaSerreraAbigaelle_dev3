import React, { useEffect, useState } from "react";

function timeToMinutes(timeStr) {
    const [time, period] = timeStr.split(" ");
    let [h, m] = time.split(":").map(Number);
    if (period.toLowerCase() === "pm" && h !== 12) h += 12;
    if (period.toLowerCase() === "am" && h === 12) h = 0;
    return h * 60 + m;
}

export default function SunArc({
    sunrise = "06:38 AM",
    sunset = "06:46 PM",
}) {
    const [nowSeconds, setNowSeconds] = useState(() => {
        const now = new Date();
        return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    });

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            setNowSeconds(now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const sunriseMin = timeToMinutes(sunrise);
    const sunsetMin = timeToMinutes(sunset);

    const sunriseSec = sunriseMin * 60;
    const sunsetSec = sunsetMin * 60;

    // progression du jour (0 = lever, 1 = coucher)
    const percent =
        nowSeconds <= sunriseSec
            ? 0
            : nowSeconds >= sunsetSec
                ? 1
                : (nowSeconds - sunriseSec) / (sunsetSec - sunriseSec);

    // demi-cercle (0 → π)
    const angle = Math.PI * percent;
    const radius = 70;
    const cx = 80;
    const cy = 80;

    // position du soleil
    const sunX = cx - radius * Math.cos(angle);
    const sunY = cy - radius * Math.sin(angle);

    return (
        <div className="sunarc-container">
            <svg width="160" height="100">
                {/* arc */}
                <path
                    d={`M${cx - radius},${cy} A${radius},${radius} 0 0,1 ${cx + radius},${cy}`}
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="4"
                />

                {/* soleil */}
                <circle
                    className="sun"
                    cx={sunX}
                    cy={sunY}
                    r="8"
                    fill="#facc15"
                    stroke="#facc15"
                    strokeWidth="2"
                />
            </svg>

            {/* horaires */}
            <div className="sunarc-times">
                <span className="sunarc-time">
                    <span className="sunarc-icon">🌅</span>
                    {sunrise}
                </span>
                <span className="sunarc-time">
                    <span className="sunarc-icon">🌇</span>
                    {sunset}
                </span>
            </div>
        </div>
    );
}
