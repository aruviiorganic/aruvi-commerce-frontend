import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  addressSchema,
  type AddressFormData,
} from "../validation/addressSchema";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const AddressForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
  });

  useEffect(() => {
    const savedAddress = localStorage.getItem("shippingAddress");

    if (savedAddress) {
      reset(JSON.parse(savedAddress));
    }
  }, [reset]);

  const onSubmit = async (data: AddressFormData) => {
    localStorage.setItem(
      "shippingAddress",
      JSON.stringify(data)
    );

    toast.success("Shipping address saved");
  };

  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-semibold">
        Shipping Address
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {/* Full Name */}
        <div>
          <Label htmlFor="fullName">Full Name</Label>

          <Input
            id="fullName"
            placeholder="John Doe"
            {...register("fullName")}
          />

          {errors.fullName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone">
            Phone Number
          </Label>

          <Input
            id="phone"
            placeholder="9876543210"
            {...register("phone")}
          />

          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Address */}
        <div>
          <Label htmlFor="addressLine">
            Address
          </Label>

          <Input
            id="addressLine"
            placeholder="House No, Street, Area"
            {...register("addressLine")}
          />

          {errors.addressLine && (
            <p className="mt-1 text-sm text-red-500">
              {errors.addressLine.message}
            </p>
          )}
        </div>

        {/* City & State */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="city">City</Label>

            <Input
              id="city"
              placeholder="Bengaluru"
              {...register("city")}
            />

            {errors.city && (
              <p className="mt-1 text-sm text-red-500">
                {errors.city.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="state">State</Label>

            <Input
              id="state"
              placeholder="Karnataka"
              {...register("state")}
            />

            {errors.state && (
              <p className="mt-1 text-sm text-red-500">
                {errors.state.message}
              </p>
            )}
          </div>
        </div>

        {/* Pincode */}
        <div>
          <Label htmlFor="pincode">
            Pincode
          </Label>

          <Input
            id="pincode"
            placeholder="560001"
            {...register("pincode")}
          />

          {errors.pincode && (
            <p className="mt-1 text-sm text-red-500">
              {errors.pincode.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Saving..."
            : "Save Address"}
        </Button>
      </form>
    </div>
  );
};

export default AddressForm;