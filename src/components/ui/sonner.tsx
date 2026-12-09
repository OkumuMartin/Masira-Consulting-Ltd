import { Toaster as Sonner } from "sonner";

/** App-wide toast host. Follows the site's own light/dark class. */
const Toaster = () => (
  <Sonner
    position="bottom-center"
    closeButton
    toastOptions={{
      classNames: {
        toast:
          "group !rounded-2xl !border !border-border !bg-card !text-card-foreground !shadow-lift !font-sans",
        description: "!text-muted-foreground",
        success: "[&_[data-icon]]:!text-success",
        error: "[&_[data-icon]]:!text-destructive",
      },
    }}
  />
);

export { Toaster };
