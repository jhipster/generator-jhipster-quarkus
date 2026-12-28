# JHipster Quarkus Blueprint

[English](README.md)

[![NPM version][npm-image]][npm-url] [![Generator CI][github-actions-generator-ci-image]][github-actions-generator-ci-url] [![Imperative Smoke Tests][github-actions-smoke-tests-image]][github-actions-smoke-tests-url]

<img src="https://raw.githubusercontent.com/jhipster/jhipster-artwork/main/family/jhipster_family_member_8.png" alt="JHipster Quarkus Family Member" width=200 style="max-width:50%;">

# 介绍

这是一个 [JHipster](https://www.jhipster.tech/) 蓝图，旨在用于 JHipster 应用程序。

# 示例

这里提供了一些示例 JHipster Quarkus 仓库，代码价值千言万语

- 经典的 [JHipster 示例应用](https://github.com/jhipster/jhipster-sample-app-quarkus)

# 前置条件

由于这是一个 [JHipster](https://www.jhipster.tech/) 蓝图，我们假设您已经安装了 JHipster 及其相关工具：

- [安装 JHipster](https://www.jhipster.tech/installation/)

# 安装

安装或更新此蓝图：

```bash
npm install -g generator-jhipster-quarkus
```

# 使用

使用此蓝图，请运行以下命令：

```bash
jhipster-quarkus
```

或者，您也可以使用：

```bash
jhipster --blueprints quarkus
```

您可以通过运行以下命令查看更新的 Quarkus 蓝图特定选项：

```bash
jhipster app --blueprints quarkus --help
```

并查找类似 `(blueprint option: quarkus)` 的内容。

## 预发布

要使用未发布的版本，请通过 git 安装：

```bash
npm install -g jhipster/generator-jhipster-quarkus#main
jhipster --blueprints quarkus --skip-jhipster-dependencies
```

## 🚦 蓝图特性：

✅ 生成应用：`jhipster-quarkus`

✅ 生成实体：`jhipster-quarkus entity <entity-name>`

✅ JDL 导入：`jhipster-quarkus jdl sample.jh`

# ❤️ 为社区贡献

有兴趣贡献代码吗？
请查看 [JHipster 贡献指南](https://github.com/jhipster/generator-jhipster/blob/master/CONTRIBUTING.md) 以开始参与。

## 本地开发蓝图版本的运行方式

在开发蓝图期间，请注意以下步骤，它们非常重要。

1. 全局链接您的蓝图

    ```
    cd generator-jhipster-quarkus
    npm link
    ```

2. 将 JHipster 的开发版本链接到您的蓝图（可选：仅在您想使用未发布的 JHipster 版本（如 master 分支或自定义 fork）时需要）

    ```
    cd generator-jhipster
    npm link

    cd quarkus
    npm link generator-jhipster
    ```

3. 为要生成的应用创建新文件夹，并在其中链接 JHipster 与您的蓝图

    ```
    mkdir my-app && cd my-app

    npm link generator-jhipster-quarkus
    npm link generator-jhipster (Optional: Needed only if you are using a non-released JHipster version)

    npx jhipster-quarkus
    ```

# 许可证

Apache 2.0，详见 [LICENSE](LICENSE)。

[npm-image]: https://img.shields.io/npm/v/generator-jhipster-quarkus.svg
[npm-url]: https://npmjs.org/package/generator-jhipster-quarkus
[github-actions-generator-ci-image]: https://github.com/jhipster/generator-jhipster-quarkus/actions/workflows/generator.yml/badge.svg
[github-actions-generator-ci-url]: https://github.com/jhipster/generator-jhipster-quarkus/actions/workflows/generator.yml
[github-actions-smoke-tests-image]: https://github.com/jhipster/generator-jhipster-quarkus/actions/workflows/smoke-test-imperative.yml/badge.svg
[github-actions-smoke-tests-url]: https://github.com/jhipster/generator-jhipster-quarkus/actions/workflows/smoke-test-imperative.yml
