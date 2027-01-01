# Antigravity

Install from a copy of the marketplace.

```sh
git clone --depth 1 https://github.com/Helms-AI/ferro-marketplace.git
agy plugin install ./ferro-marketplace/plugins/ferro-disk
```

| To | Run |
|---|---|
| See what you have | `agy plugin list` |
| Pause a plugin | `agy plugin disable ferro-disk` |
| Remove a plugin | `agy plugin uninstall ferro-disk` |
| Check a plugin first | `agy plugin validate ./ferro-marketplace/plugins/ferro-disk` |

## Update

```sh
git -C ferro-marketplace pull && agy plugin install ./ferro-marketplace/plugins/ferro-disk
```

After installing, you can delete the copy. Antigravity keeps its own.
