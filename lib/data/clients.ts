export interface Client {
  id: string;
  name: string;
  logo: string;
}

export const clients: Client[] = [
  {
    id: "client-1",
    name: "Madhya Pradesh Government",
    logo: "/images/clients/mp-govt.png",
  },
  {
    id: "client-2",
    name: "Bhopal Municipal Corporation",
    logo: "/images/clients/bmc.png",
  },
  {
    id: "client-3",
    name: "BHEL Bhopal",
    logo: "/images/clients/bhel.png",
  },
  {
    id: "client-4",
    name: "Indian Railways",
    logo: "/images/clients/railways.png",
  },
  {
    id: "client-5",
    name: "State Bank of India",
    logo: "/images/clients/sbi.png",
  },
  {
    id: "client-6",
    name: "Tata Motors",
    logo: "/images/clients/tata.png",
  },
  {
    id: "client-7",
    name: "Reliance Industries",
    logo: "/images/clients/reliance.png",
  },
  {
    id: "client-8",
    name: "Mahindra Group",
    logo: "/images/clients/mahindra.png",
  },
];

// Get client by ID
export const getClientById = (id: string): Client | undefined => {
  return clients.find((client) => client.id === id);
};
