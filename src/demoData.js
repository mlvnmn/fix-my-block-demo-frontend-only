// Demo data for presentation - realistic sample issues
export const DEMO_ISSUES = [
    {
        id: 1,
        title: "Large pothole on MG Road",
        description: "A deep pothole near the intersection causing traffic hazards. Multiple vehicles have been damaged. Needs urgent repair.",
        latitude: 28.6315,
        longitude: 77.2167,
        category: "pothole",
        status: "reported",
        image_url: null,
        image_hash: "abc123",
        created_at: "2026-03-08T10:30:00"
    },
    {
        id: 2,
        title: "Broken streetlight near Connaught Place",
        description: "Street light has been out for 2 weeks. The area is very dark at night making it unsafe for pedestrians.",
        latitude: 28.6328,
        longitude: 77.2197,
        category: "streetlight",
        status: "pending",
        image_url: null,
        image_hash: "def456",
        created_at: "2026-03-07T15:45:00"
    },
    {
        id: 3,
        title: "Blocked drainage on Ring Road",
        description: "Storm drain is completely blocked with debris. Water logging occurs every time it rains causing traffic jams.",
        latitude: 28.5855,
        longitude: 77.2090,
        category: "drainage",
        status: "resolved",
        image_url: null,
        image_hash: "ghi789",
        created_at: "2026-03-05T09:15:00"
    },
    {
        id: 4,
        title: "Garbage dump near Sarojini Nagar Market",
        description: "Overflowing garbage bins near the market entrance. Foul smell and hygiene risk for shoppers and nearby residents.",
        latitude: 28.5740,
        longitude: 77.2010,
        category: "garbage",
        status: "reported",
        image_url: null,
        image_hash: "jkl012",
        created_at: "2026-03-09T08:00:00"
    },
    {
        id: 5,
        title: "Road surface damage near AIIMS",
        description: "Multiple potholes and cracks on the road leading to AIIMS hospital. Ambulances are affected during emergencies.",
        latitude: 28.5672,
        longitude: 77.2100,
        category: "pothole",
        status: "pending",
        image_url: null,
        image_hash: "mno345",
        created_at: "2026-03-10T11:20:00"
    },
    {
        id: 6,
        title: "Flickering streetlight on Lodhi Road",
        description: "Streetlight keeps flickering on and off causing visibility problems for drivers at night.",
        latitude: 28.5930,
        longitude: 77.2270,
        category: "streetlight",
        status: "resolved",
        image_url: null,
        image_hash: "pqr678",
        created_at: "2026-03-04T18:30:00"
    },
    {
        id: 7,
        title: "Sewage overflow in Lajpat Nagar",
        description: "Sewage is overflowing onto the main road. Extremely unhygienic conditions for residents and passersby.",
        latitude: 28.5697,
        longitude: 77.2422,
        category: "drainage",
        status: "reported",
        image_url: null,
        image_hash: "stu901",
        created_at: "2026-03-11T07:45:00"
    },
    {
        id: 8,
        title: "Construction waste dumped near India Gate",
        description: "Illegal dumping of construction debris near the tourist area. Ruins the aesthetic and poses safety hazards.",
        latitude: 28.6129,
        longitude: 77.2295,
        category: "garbage",
        status: "pending",
        image_url: null,
        image_hash: "vwx234",
        created_at: "2026-03-10T14:10:00"
    }
];

export const DEMO_STATS = {
    total_issues: 8,
    resolved: 2,
    pending: 3
};
