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

// Defining schemas more indepth

// Primitives
z.string();
z.number();
(z.bigint(), z.boolean());
z.undefined();
z.null();

// Coercion
console.log(z.coerce.string().parse("38"));

// the input type of a coerced schema is unknown by default we can specify this by passing a generic type
const A = z.coerce.number<string | number>();
type AInput = z.input<typeof A>;

// Literals
const fish = z.literal("fish");
const tunaFish = z.literal(["fish", "tuna"]);
type TunaFish = z.infer<typeof tunaFish>;

// javascript literals null and undefined
z.undefined();
z.null();
z.void();

// extracting the set of allowed values for a literal schema

const values = tunaFish.values;
console.log(values);
console.log(fish.value); // string
console.log(fish.values); //set

// built in string validation and transforms APIs.
z.string().startsWith("ee");
z.string().endsWith("gu");
z.string().toLowerCase();
z.string().toUpperCase();
z.string().length(2);
z.string().max(5);
z.string().min(4);
z.string().nonempty();

// validate emails with z.email or z.email({pattern: regex})
