# St. Camillus de Lellis Catholic Church — Web Portal

[![Parish Website](https://img.shields.io/badge/Status-Production%20Ready-emerald?style=for-the-badge)](https://github.com/Kennysaruni/st-camillus)
[![Build Status](https://img.shields.io/badge/Build-Passing-blue?style=for-the-badge)](https://github.com/Kennysaruni/st-camillus)
[![Archdiocese](https://img.shields.io/badge/Archdiocese-Nairobi-amber?style=for-the-badge)](https://www.archdioceseofnairobi.org)

A modern, responsive, and editorial web portal built for **St. Camillus de Lellis Catholic Church, Karuguru** (Outstation of St. Peter's Parish, Kwihota under the pastoral care of the Camillian Fathers). Located in Ruiru, Kenya, this application represents the digital sanctuary of a self-sustaining congregation of over 600 members, 200 families, and 11 Small Christian Communities (Jumuiyas).

---

## 🌟 Key Features

### 1. Dynamic Liturgical Theme Engine
The website incorporates a customized liturgical provider ([LiturgicalContext.tsx](file:///home/kenny/projects/st-camillus/src/context/LiturgicalContext.tsx)) that dynamically calculates the active Catholic liturgical season based on the Gregorian calendar date:
*   **Ordinary Time** $\rightarrow$ **Forest Green** (`#1E5E2F`) — Symbolizes growth, hope, and life.
*   **Lent & Advent** $\rightarrow$ **Royal Violet** (`#5A1A8F`) — Symbolizes penance, expectation, and preparation.
*   **Easter & Christmas** $\rightarrow$ **Vatican Gold** (`#B88E10`) — Symbolizes light, resurrection, and joy.
*   **Feast Days & Martyr Memorials** $\rightarrow$ **Crimson Red** (`#B71C1C`) — Symbolizes the fire of charity, blood, and martyrdom.

The website's primary color accents, badges, lines, and calendar overlays automatically update without manual configuration or user toggles.

### 2. Daily Readings Portal (`/readings`)
Feeds the parish community with the daily Word of God:
*   **Calendar Integration**: Displays specific liturgical days (e.g. *Solemnity of the Most Holy Trinity*).
*   **Reading Selection Tabs**: Switch smoothly between the First Reading, Responsorial Psalm, Second Reading (for Sundays/Feasts), and Gospel.
*   **Structured Homily Reflections**: Daily theological reflections aligned with the Camillian charism.
*   **Automated Fallbacks**: Includes a Gregorian calendar date lookup database (around June 2026) with automated seasonal fallbacks when out-of-range.

### 3. Matangazo (Announcements) Bulletin (`/matangazo`)
An interactive bulletin board for Sunday notices:
*   **Categories**: Filter announcements by Liturgy, Development, Jumuiya notices, Welfare, or general parish updates.
*   **Search**: Fully responsive search by keyword or date.
*   **Bulletins**: Archives section to view and download past weekly PDF bulletins.

### 4. Parish Leadership & Clergy (`/leadership`)
Detailed profiles and canonical governance:
*   **Parish Priest**: Rev. Fr. Reuben Njagi (MI) and his welcome message on the Camillian legacy.
*   **Executive Committee**: Highlights the roles of the outstation leaders (Moderator, Vice Moderator, Secretary, Treasurer, and Jumuiya representatives).

### 5. Stewardship & Strategic Plan (`/giving` & `/strategic`)
*   **Strategic Plan 2026–2031**: Outlines the 5 Key Result Areas (KRAs) and immediate priority projects (compound drainage, perimeter wall, CCTV installation, cathedral flooring, and land acquisition).
*   **Designated Funds**: High-fidelity cards outlining the General Operations Fund, Capital Projects, and obligations.
*   **Payment Integration**: Copy-to-clipboard blocks for verified MPESA Paybill (`522522`) and direct bank wire transfers (Co-operative Bank Ruiru Branch).

---

## 🛠️ Technology Stack

*   **Framework**: [React 19](https://react.dev/) with [Vite](https://vite.dev/) as the build tool.
*   **Language**: [TypeScript](https://www.typescriptlang.org/) for robust type safety.
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) for fluid responsive design.
*   **Animations**: [Framer Motion](https://www.framer.com/motion/) for micro-interactions and smooth page transitions.
*   **Icons**: [Lucide React](https://lucide.dev/) for vector iconography.
*   **Performance Tuning**: Bloated Framer Motion loops on blurred backgrounds have been replaced with static, GPU-cached CSS `radial-gradients` to prevent lag on mobile devices (e.g., Samsung S-Series or entry-level phones).

---

## 📂 Project Structure

```bash
st-camillus/
├── public/
│   └── logo.png              # Favicon & Open Graph preview image
├── src/
│   ├── assets/               # Local optimized images (Milestones, Clergy, Ministries)
│   ├── components/
│   │   ├── AuraBackground.tsx # GPU-cached radial backdrop glow
│   │   ├── Footer.tsx         # Consolidated contact, address, and legal details
│   │   ├── GlassCard.tsx      # Standardized glassmorphism design utility
│   │   ├── Hero.tsx           # Split-badge Sunday Mass banner & carousel
│   │   ├── History.tsx        # Milestone timeline (2018 - 2026)
│   │   ├── LiturgicalSchedule.tsx # Sacramental classes & weekly hours
│   │   ├── Matangazo.tsx      # Interactive announcements & archives
│   │   ├── Ministries.tsx     # Parish associations & Small Christian Communities
│   │   ├── Navbar.tsx         # Full-width navigation bar with clean routing links
│   │   ├── PriestMessage.tsx  # Welcome portal & Executive Committee profile
│   │   ├── Readings.tsx       # Date-driven daily readings & reflections
│   │   ├── Stewardship.tsx    # Mobile/wire donation details & clipboard actions
│   │   └── StrategicPlan.tsx  # KRA checklist & immediate parish priorities
│   ├── context/
│   │   └── LiturgicalContext.tsx # Automatic Roman Rite season calculator
│   ├── App.tsx                # HTML5 History router assembly
│   ├── index.css              # Global custom typography (Cormorant Garamond)
│   └── main.tsx               # App entrypoint
├── index.html                 # HTML metadata, SEO, and OG social media tags
├── package.json               # Node script list & dependencies
└── tsconfig.json              # TypeScript compilation profile
```

---

## 🚀 Getting Started

### Prerequisites
Ensure you have **Node.js** (v18 or higher) and **npm** installed on your system.

### Installation & Run

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/Kennysaruni/st-camillus.git
    cd st-camillus
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the local development server**:
    ```bash
    npm run dev
    ```
    Once started, navigate to `http://localhost:3000/` in your browser.

4.  **Lint & compile checks**:
    ```bash
    npm run lint
    ```

5.  **Build for production**:
    ```bash
    npm run build
    ```
    This builds the optimized bundle inside the `dist` directory, ready to be hosted on platforms like **Vercel** or **Netlify**.

---

## 🛡️ Transparency & Legal Status
All land parcels utilized by the church (**Ruiru Kiu Block 2/4512 & 2/4513**) are fully registered and secured, ensuring administrative legitimacy and institutional safety. The church operates under the direct ecclesiastical care of the Archdiocese of Nairobi.
