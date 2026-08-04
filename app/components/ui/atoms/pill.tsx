import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/app/lib/utils";

const pillVariants = cva(
    "inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium",
    {
        variants: {
            type: {
                default: "bg-gray-300 text-gray-1200",
                pending: "bg-orange-100 text-orange-600",
                progress: "bg-blue-100 text-blue-600",
                submitted: "bg-violet-100 text-violet-600",
                review: "bg-amber-100 text-amber-700",
                success: "bg-green-100 text-green-600",
                failed: "bg-red-100 text-red-500",
                expired: "bg-gray-300 text-gray-1100",
            },
        },
        defaultVariants: {
            type: "default",
        },
    },
);

type PillProps = React.ComponentProps<"span"> & VariantProps<typeof pillVariants>;

const Pill = ({ className, type, ...props }: PillProps) => {
    return <span className={cn(pillVariants({ type }), className)} {...props} />;
};

export { pillVariants };
export default Pill;
