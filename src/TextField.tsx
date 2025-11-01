import { Controller } from "react-hook-form";
import { Text, TextInput, View } from "react-native";

function TextField({ label, name, control, rules } : any) {
  return (
    <View style={{ marginVertical: 8 }}>
      <Text>{label}</Text>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <>
            <TextInput
              placeholder={label}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              style={{ borderWidth: 1, borderColor: 'gray', borderRadius: 4, padding: 8 }}
            />
            {!!error?.message && (
              <Text style={{ color: 'red', marginTop: 4 }}>{String(error.message)}</Text>
            )}
          </>
        )}
      />
    </View>
  );
}


export default TextField;