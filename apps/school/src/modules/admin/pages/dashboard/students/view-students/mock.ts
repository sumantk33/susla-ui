type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

export const payments: Payment[] = [
  {
    id: "728ed52f",
    amount: 100,
    status: "pending",
    email: "m@example.com",
  },
  {
    id: "489e1d42",
    amount: 250,
    status: "success",
    email: "john@example.com",
  },
  {
    id: "a17bc932",
    amount: 499,
    status: "processing",
    email: "sara@example.com",
  },
  {
    id: "c83d92aa",
    amount: 150,
    status: "failed",
    email: "dev@example.com",
  },
  {
    id: "1f92ab66",
    amount: 899,
    status: "success",
    email: "kate@example.com",
  },
  {
    id: "24ae9c11",
    amount: 60,
    status: "pending",
    email: "tom@example.com",
  },
  {
    id: "b34c1e77",
    amount: 125,
    status: "processing",
    email: "alex@example.com",
  },
  {
    id: "9ac0d422",
    amount: 350,
    status: "success",
    email: "meera@example.com",
  },
  {
    id: "fa12bc09",
    amount: 780,
    status: "failed",
    email: "vivek@example.com",
  },
  {
    id: "49de7120",
    amount: 220,
    status: "success",
    email: "raj@example.com",
  },
  {
    id: "a7d193fe",
    amount: 330,
    status: "pending",
    email: "tina@example.com",
  },
  {
    id: "cb1183d9",
    amount: 990,
    status: "processing",
    email: "sam@example.com",
  },
  {
    id: "3de44b88",
    amount: 410,
    status: "failed",
    email: "amit@example.com",
  },
  {
    id: "5f92aa67",
    amount: 70,
    status: "success",
    email: "jess@example.com",
  },
  {
    id: "91cd7fe4",
    amount: 560,
    status: "processing",
    email: "leo@example.com",
  },
  {
    id: "8ba4f0d2",
    amount: 275,
    status: "pending",
    email: "david@example.com",
  },
  {
    id: "e92f7741",
    amount: 640,
    status: "success",
    email: "arun@example.com",
  },
  {
    id: "0af1d903",
    amount: 85,
    status: "failed",
    email: "niki@example.com",
  },
  {
    id: "f3bd129e",
    amount: 720,
    status: "success",
    email: "priya@example.com",
  },
  {
    id: "64de5590",
    amount: 135,
    status: "processing",
    email: "harry@example.com",
  },
  {
    id: "2acbd490",
    amount: 450,
    status: "pending",
    email: "steve@example.com",
  },
  {
    id: "7ef55320",
    amount: 915,
    status: "success",
    email: "lisa@example.com",
  },
  {
    id: "3a912ef1",
    amount: 199,
    status: "processing",
    email: "sudeep@example.com",
  },
  {
    id: "d4fb01c8",
    amount: 340,
    status: "failed",
    email: "chris@example.com",
  },
  {
    id: "bb12ca99",
    amount: 780,
    status: "success",
    email: "anu@example.com",
  },
];
