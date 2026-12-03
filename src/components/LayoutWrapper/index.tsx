import { Layout } from "antd";
import cls, { Argument } from "classnames";
import { useEffect, useState } from "react";
import Crumb, { CrumbProps } from "./Crumb";
import Footer, { FooterProps } from "./Footer";
import Header, { HeaderProps } from "./Header";
import { useBreadcrumbVisibility, useSiderVisibility } from "./hooks";
import stl from "./index.module.less";
import { compactLayoutQuery, getLayoutSizing } from "./layoutSizing";
import Sider, { getSiderCfg, SiderProps } from "./Sider";
import { LayoutWrapperSiderMode } from "./type";

export * from "./type";
export * as layoutWrapperUtils from "./utils";
export * as layoutWrapperHooks from "./hooks";

export type LayoutWrapperProps = {
  className?: Argument;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  /**
   * 最小页面宽度
   * 默认值 1200，开启 responsive 时为 1024
   */
  minPageWidth?: number;
  /** 根据桌面浏览器宽度切换紧凑侧栏 */
  responsive?: boolean;
  /**
   * 页面顶部
   * 快捷属性，等同于 headerProps.children
   */
  header?: React.ReactNode;
  /**
   * 页面底部
   * 快捷属性，等同于 footerProps.children
   */
  footer?: React.ReactNode;
  /** 页头属性 */
  headerProps?: HeaderProps;
  /** 页脚属性 */
  footerProps?: FooterProps;
  /**  侧边栏属性 */
  siderProps?: SiderProps;
  /** 面包屑属性 */
  crumbProps?: CrumbProps;
  /** 内容属性 */
  containerProps?: {
    className?: Argument;
    style?: React.CSSProperties;
  };
};

/**
 * 页面布局组件
 */
export const LayoutWrapper = (props: LayoutWrapperProps) => {
  const {
    className,
    style,
    children,
    responsive = false,
    minPageWidth = responsive ? 1024 : 1200,
    header,
    footer,
    headerProps,
    footerProps,
    siderProps,
    crumbProps,
    containerProps,
  } = props;
  const { children: headerChildren = header, ...headerRestProps } =
    headerProps || {};
  const { children: footerChildren = footer, ...footerRestProps } =
    footerProps || {};
  const {
    mode: siderMode = LayoutWrapperSiderMode.VERTICAL,
    expandedWidth,
    ...siderRestProps
  } = siderProps || {};

  const [compact, setCompact] = useState(false);
  useEffect(() => {
    if (!responsive || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia(compactLayoutQuery);
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [responsive]);

  const compactSider = responsive && compact;
  const activeSiderMode = compactSider
    ? LayoutWrapperSiderMode.VERTICAL
    : siderMode;
  const { currentWidth = 0 } = getSiderCfg(siderMode, expandedWidth);
  const { currentWidth: compactWidth = 0 } = getSiderCfg(
    LayoutWrapperSiderMode.VERTICAL,
  );

  const showSider = useSiderVisibility();
  const showBreadcrumb = useBreadcrumbVisibility();
  const { contentMinWidth } = getLayoutSizing({
    preferredWidth: currentWidth,
    compactWidth,
    minPageWidth,
    showSider: responsive ? showSider : true,
    compact: compactSider,
  });

  return (
    <Layout
      className={cls(stl.layout, responsive && stl.responsive, className)}
      style={style}
    >
      {headerChildren ? (
        <Header
          {...headerRestProps}
          className={cls(stl.header, headerRestProps.className)}
        >
          {headerChildren}
        </Header>
      ) : null}
      <Layout className={stl.body}>
        {showSider ? (
          <Sider
            mode={activeSiderMode}
            expandedWidth={expandedWidth}
            {...siderRestProps}
            className={cls(stl.sider, siderRestProps.className)}
          />
        ) : null}
        <Layout.Content className={stl.content}>
          <div
            className={stl.main}
            style={{
              minWidth: contentMinWidth,
            }}
          >
            {showBreadcrumb ? (
              <Crumb
                {...crumbProps}
                className={cls(stl.crumb, crumbProps?.className)}
              />
            ) : null}
            <div
              {...containerProps}
              className={cls(stl.container, containerProps?.className)}
            >
              {children}
            </div>
          </div>
        </Layout.Content>
      </Layout>
      {footerChildren ? (
        <Footer
          {...footerRestProps}
          className={cls(stl.footer, footerRestProps.className)}
        >
          {footerChildren}
        </Footer>
      ) : null}
    </Layout>
  );
};

LayoutWrapper.Header = Header;
LayoutWrapper.Footer = Footer;
LayoutWrapper.Crumb = Crumb;
LayoutWrapper.Sider = Sider;

export default LayoutWrapper;
