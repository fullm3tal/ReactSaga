import { Button, ScrollView, View } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import TextField from "./TextField";
import { InformationDetailSchema, type InformationDetailForm } from "./schemas/informationDetail";


 function InformationDetailScreen() {
  const { control, handleSubmit } = useForm<InformationDetailForm>({
    resolver: zodResolver(InformationDetailSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
    },
  });

  const onSubmit = (data: InformationDetailForm) => {
    // For now, just log the valid data; integrate API call here later
    console.log("Information Detail submit:", data);
  };

  return (
    <ScrollView style={{flex: 1, padding: 16}} contentContainerStyle={{ gap: 12 }}>
        <TextField label="First Name" name="firstName" control={control} rules={{}} />
        <TextField label="Last Name" name="lastName" control={control} rules={{}} />
        <TextField label="Email" name="email" control={control} rules={{}} />
        <TextField label="Phone" name="phone" control={control} rules={{}} />
        <TextField label="Address" name="address" control={control} rules={{}} />
      <Button title="Submit" onPress={handleSubmit(onSubmit)} />
    </ScrollView>
  );
}

export default InformationDetailScreen; 