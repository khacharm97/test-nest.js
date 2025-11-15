export interface IConfig {
  port: number;
  nodeEnv: string;
  mongo: {
    uri: string;
  };
  tcp: {
    auth: {
      host: string;
      port: number;
    };
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
}

