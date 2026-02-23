export const logger = {
  info(event: string, fields: Record<string, unknown>) {
    console.log(event, fields);
  },
};
