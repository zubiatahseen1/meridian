import { Button } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="flex flex-col items-start gap-3">
      <h1 className="text-2xl font-semibold">No access</h1>
      <p className="text-default-500">
        You don't have permission to view this page.
      </p>
      <Button as={Link} to="/" color="primary">
        Back to Home
      </Button>
    </div>
  );
}
