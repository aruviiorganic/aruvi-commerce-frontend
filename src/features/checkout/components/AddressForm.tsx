import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  addressSchema,
  type AddressFormData,
} from "../validation/addressSchema";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const ADDRESS_FORM_ID = "shipping-address-form";

interface AddressFormProps {
  onSubmit: (data: AddressFormData) => void;
}

const AddressForm = ({ onSubmit }: AddressFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
  });

  useEffect(() => {
    const savedAddress = localStorage.getItem("shippingAddress");
    if (savedAddress) {
      try {
        reset(JSON.parse(savedAddress));
      } catch {
        localStorage.removeItem("shippingAddress");
      }
    }
  }, [reset]);

  const handleValidSubmit = (data: AddressFormData) => {
    localStorage.setItem("shippingAddress", JSON.stringify(data));
    onSubmit(data);
  };

  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-2xl font-semibold">Delivery Details</h2>
      <p className="mb-6 text-sm text-gray-500">
        Fill your details, then tap Order on WhatsApp. Your order will
        open in WhatsApp, ready to send.
      </p>

      <form
        id={ADDRESS_FORM_ID}
        onSubmit={handleSubmit(handleValidSubmit)}
        className="space-y-5"
        noValidate
      >
        <div>
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            placeholder="Your name"
            autoComplete="name"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            placeholder="9876543210"
            inputMode="numeric"
            autoComplete="tel"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="addressLine">Address</Label>
          <Input
            id="addressLine"
            placeholder="House No, Street, Area"
            autoComplete="street-address"
            {...register("addressLine")}
          />
          {errors.addressLine && (
            <p className="mt-1 text-sm text-red-500">
              {errors.addressLine.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              placeholder="Bengaluru"
              autoComplete="address-level2"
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
              autoComplete="address-level1"
              {...register("state")}
            />
            {errors.state && (
              <p className="mt-1 text-sm text-red-500">
                {errors.state.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="pincode">Pincode</Label>
          <Input
            id="pincode"
            placeholder="560001"
            inputMode="numeric"
            autoComplete="postal-code"
            {...register("pincode")}
          />
          {errors.pincode && (
            <p className="mt-1 text-sm text-red-500">
              {errors.pincode.message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddressForm;
