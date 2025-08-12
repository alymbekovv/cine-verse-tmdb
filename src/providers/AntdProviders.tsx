import { ConfigProvider, type ThemeConfig } from "antd";
import type { FC, ReactNode } from "react";

interface IAntdProviedersProps {
  children: ReactNode;
}
const config: ThemeConfig = {
  token: {},
  components: {
    Button: {
      colorBgContainer: "red",
    },
  },
};

const AntdProviders: FC<IAntdProviedersProps> = ({ children }) => {
  return <ConfigProvider theme={config}>{children}</ConfigProvider>;
};

export default AntdProviders;
