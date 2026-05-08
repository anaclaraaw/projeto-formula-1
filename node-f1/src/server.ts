import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});


const teams = [
  { id: 1, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 2, name: "Ferrari", base: "Maranello, Italy" },
  { id: 3, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 4, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 5, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 6, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 7, name: "Williams", base: "Grove, United Kingdom" },
  { id: 8, name: "Haas", base: "Kannapolis, United States" },
  { id: 9, name: "Sauber", base: "Hinwil, Switzerland" },
  { id: 10, name: "RB (Visa Cash App RB)", base: "Faenza, Italy" },
];


const drivers = [
  { id: 1, name: "Sebastian Vettel", teamId: 1 },
  { id: 2, name: "Daniel Ricciardo", teamId: 1 },

  { id: 3, name: "Michael Schumacher", teamId: 2 },
  { id: 4, name: "Felipe Massa", teamId: 2 },

  { id: 5, name: "Jenson Button", teamId: 3 },
  { id: 6, name: "Nico Rosberg", teamId: 3 },

  { id: 7, name: "Mika Hakkinen", teamId: 4 },
  { id: 8, name: "David Coulthard", teamId: 4 },

  { id: 9, name: "Rubens Barrichello", teamId: 5 },
  { id: 10, name: "Jacques Villeneuve", teamId: 5 },

  { id: 11, name: "Jean Alesi", teamId: 6 },
  { id: 12, name: "Gerhard Berger", teamId: 6 },

  { id: 13, name: "Nigel Mansell", teamId: 7 },
  { id: 14, name: "Riccardo Patrese", teamId: 7 },

  { id: 15, name: "Emerson Fittipaldi", teamId: 8 },
  { id: 16, name: "Nelson Piquet", teamId: 8 },

  { id: 17, name: "Niki Lauda", teamId: 9 },
  { id: 18, name: "James Hunt", teamId: 9 },

  { id: 19, name: "Jochen Rindt", teamId: 10 },
  { id: 20, name: "Mario Andretti", teamId: 10 },
];

server.get("/", async () => {
  return {
    message: "🏎️ F1 API rodando!",
    routes: ["/teams", "/drivers", "/drivers/:id"]
  };
});

server.get("/teams", async (request, reply) => {
  const { name } = request.query as { name?: string };

  let filteredTeams = teams;

  if (name) {
    filteredTeams = filteredTeams.filter((t) =>
      t.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  return reply.send({ teams: filteredTeams });
});


server.get("/drivers", async (request, reply) => {
  const { name, team } = request.query as {
    name?: string;
    team?: string;
  };

  let filteredDrivers = drivers;

  if (name) {
    filteredDrivers = filteredDrivers.filter((d) =>
      d.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  
  if (team) {
    filteredDrivers = filteredDrivers.filter((d) => {
      const teamName = teams.find((t) => t.id === d.teamId)?.name;
      return teamName?.toLowerCase() === team.toLowerCase();
    });
  }


  const result = filteredDrivers.map((driver) => {
    const team = teams.find((t) => t.id === driver.teamId);

    return {
      ...driver,
      teamName: team?.name,
    };
  });

  return reply.send({ drivers: result });
});

server.get<{ Params: { id: string } }>(
  "/drivers/:id",
  async (request, reply) => {
    const id = Number(request.params.id);

    if (isNaN(id)) {
      return reply.code(400).send({ message: "Invalid ID" });
    }

    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      return reply.code(404).send({ message: "Driver Not Found" });
    }

    const team = teams.find((t) => t.id === driver.teamId);

    return reply.send({
      ...driver,
      teamName: team?.name,
    });
  }
);


server.listen({ port: 3333 }, () => {
  console.log("🏎️ Server running on http://localhost:3333");
});