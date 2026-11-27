import { Button } from "@heroui/react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-3">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-default-500">
        The page you are looking for does not exist.
      </p>
      <Button as={Link} to={"/"} color="primary">
        Back to Home
      </Button>
    </div>
  );
}
