interface IfProps {
  test: boolean;
  children: React.ReactNode;
}

const If = ({ test, children }: IfProps) => {
  if (!test) return null;

  return children;
};

export { If };
