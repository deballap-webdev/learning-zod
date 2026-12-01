import * as z from "zod";
import { ZodError } from "zod";

// Define a Schema
const user = z.object({
  name: z.string().transform((val) => val.length),
});

// Parsing data
console.log(user.parse({ name: "Debbie" }));

// Handling Errors
try {
  user.parse({ name: 45 });
} catch (err) {
  if (err instanceof ZodError) {
    console.log(err.issues);
  } else {
    console.log("An unexpected error has occured");
  }
}

// using safeParse

const result = user.safeParse({ name: "Debbie" });

if (result.success) {
  console.log(result.data);
} else {
  console.log(result.error.issues);
}

// infering types

type UserType = z.infer<typeof user>;
type UserOutputType = z.output<typeof user>;
type UserInputType = z.input<typeof user>;
