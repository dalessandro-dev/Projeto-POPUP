import "./App.css";
import { Aside } from "./components/Aside";
import { Container } from "./components/Container";
import { Main } from "./components/Main";
import { SearchInput } from "./components/SearchInput";
import { Typography } from "./components/Typography";
import Card from "./components/Card";
import { DailyBudget } from "./components/DailyBudget";
import { SavingsStatus } from "./components/SavingsStatus";
import { Transactions } from "./components/Transactions";
import { Banks } from "./components/Banks";

function App() {
  const transactions = [
    { description: "iFood", value: -20, date: "2024-10-01T00:00:00-03:00" },
    {
      description: "Papelaria Mila",
      value: -80,
      date: "2024-10-03T00:00:00-03:00",
    },
    {
      description: "Freela (2ª parte)",
      value: 1000,
      date: "2024-10-03T00:00:00-03:00",
    },
    {
      description: "Magazine Luiza",
      value: -300,
      date: "2024-10-05T00:00:00-03:00",
    },
  ];

  const banks = [
    { bank: "Anybank", balance: 1200 },
    { bank: "Bytebank", balance: 800 },
    { bank: "Switch Bank", balance: 1800 },
  ];

  return (
    <div className="bg-neutral-darker">
      <Container>
        <Aside />
        <Main>
          <SearchInput placeholder="Procure seu dinheiro..." />

          <div>
            <Typography variant="h1">Bem-vindo, Juracy de Paula!</Typography>
            <Typography variant="body">
              Veja como estão suas finanças hoje.
            </Typography>
          </div>

          <section className="grid grid-cols-2 gap-6">
            <Card>
              <Card.Header>
                <Typography variant="h2">
                  Orçamento diário disponível
                </Typography>
              </Card.Header>
              <Card.Body>
                <DailyBudget value={200} />
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>
                <Typography variant="h2">
                  Progresso da meta financeira
                </Typography>
              </Card.Header>
              <Card.Body density="deep">
                <SavingsStatus percent={30} />
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>
                <Typography variant="h2">Movimentação financeira</Typography>
              </Card.Header>
              <Card.Body>
                <Transactions items={transactions} /> 
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>
                <Typography variant="h2">Minhas contas</Typography>
              </Card.Header>
              <Card.Body>
                <Banks items={banks} />
              </Card.Body>
            </Card>
          </section>
        </Main>
      </Container>
    </div>
  );
}

export default App;
