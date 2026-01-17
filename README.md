# Financial Decision & Compliance Copilot

An AI-powered financial decision and compliance copilot for startups and small businesses. This application helps founders make the right financial decisions at the right time by analyzing cash flow, predicting risks, and providing actionable recommendations.

## Features

- 📊 **Cash Flow Analysis**: Real-time analysis of cash flow health, burn rate, and runway
- ⚠️ **Risk Prediction**: Identify financial and compliance risks with 30/60/90-day forecasts
- 🎯 **AI-Powered Recommendations**: Get clear, actionable insights prioritized for survival
- 🔴 **Critical Risk Alerts**: Proactive identification of critical financial issues
- 🟡 **Warning Signals**: Early warnings for potential problems
- 🟢 **Safe Zone Tracking**: Monitor healthy financial metrics

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js Server Actions
- **Database**: PostgreSQL with Prisma ORM
- **AI**: OpenAI GPT-4 for decision recommendations

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- OpenAI API key

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Set up environment variables:

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/financial_copilot"
OPENAI_API_KEY="your-openai-api-key"
```

3. Set up the database:

```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
 ├─ app/
 │   ├─ layout.tsx              # Root layout
 │   ├─ page.tsx                 # Landing page
 │   ├─ globals.css              # Global styles
 │   ├─ dashboard/
 │   │   ├─ page.tsx             # Main dashboard
 │   │   ├─ actions.ts           # Server actions
 │   │   └─ components/
 │   │       ├─ MetricsCard.tsx  # Metric display card
 │   │       ├─ RiskPanel.tsx    # Risk analysis panel
 │   │       └─ DecisionBox.tsx  # AI recommendation box
 │   └─ auth/
 │       └─ page.tsx             # Authentication page
 ├─ lib/
 │   ├─ ai.ts                    # AI decision engine
 │   ├─ db.ts                    # Database connection
 │   └─ finance.ts               # Financial calculations
 └─ prisma/
     └─ schema.prisma            # Database schema
```

## Key Components

### Financial Calculations (`lib/finance.ts`)

- Burn rate calculation
- Runway estimation
- Cash flow analysis
- Risk identification

### AI Decision Engine (`lib/ai.ts`)

- Analyzes financial metrics and risks
- Generates actionable recommendations
- Explains consequences and expected outcomes

### Dashboard (`app/dashboard/`)

- Displays key financial metrics
- Shows risk analysis for 30/60/90 days
- Presents AI-generated recommendations

## Database Schema

The application uses Prisma with the following main models:

- `User`: User accounts
- `Company`: Company profiles
- `Transaction`: Income and expense transactions
- `Invoice`: Outstanding invoices and receivables
- `RecurringExpense`: Recurring expenses
- `ComplianceItem`: Tax and compliance deadlines
- `PayrollItem`: Payroll obligations
- `CashSnapshot`: Historical cash balance snapshots

## Usage

1. **Set up your company**: Create a company profile
2. **Add financial data**: Import or manually enter:
   - Income and expense transactions
   - Outstanding invoices
   - Recurring expenses
   - Compliance deadlines
   - Payroll information
   - Current cash balance
3. **View dashboard**: See your financial health and get AI recommendations
4. **Take action**: Follow the recommended actions to improve your financial position

## Development

- Run development server: `npm run dev`
- Generate Prisma client: `npm run db:generate`
- Push database changes: `npm run db:push`
- Open Prisma Studio: `npm run db:studio`

## License

MIT
