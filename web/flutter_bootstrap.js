// Custom Flutter web bootstrap.
//
// Why this file exists: Flutter web does not put a content hash in
// main.dart.js, so its URL never changes between builds. The live site was
// served with `Cache-Control: public, max-age=604800`, so every browser that
// had visited kept replaying a 7-day-old main.dart.js from its own HTTP cache
// without ever asking the server again -- a new deploy simply did not reach
// them. web/.htaccess fixes the headers going forward, but headers alone
// cannot evict a copy a browser has already stored.
//
// So the URL itself carries the build's service worker version. Each build
// produces a different one, which makes the entrypoint a URL the browser has
// never seen, and the stale copy becomes unreachable.
//
// NOTE: the placeholders below are expanded by `flutter build web` wherever
// they appear in this file -- inside comments too. Do not write their names
// in prose here; that is how flutter.js once ended up inlined into a comment
// and broke the whole bundle.

{{flutter_js}}
{{flutter_build_config}}

(function () {
  // The placeholder expands to a quoted string already, so no quotes here.
  var version = {{flutter_service_worker_version}};

  if (window._flutter && _flutter.buildConfig && _flutter.buildConfig.builds) {
    _flutter.buildConfig.builds.forEach(function (build) {
      if (build.mainJsPath && build.mainJsPath.indexOf("?") === -1) {
        build.mainJsPath = build.mainJsPath + "?v=" + version;
      }
    });
  }

  _flutter.loader.load({
    serviceWorkerSettings: {
      serviceWorkerVersion: version,
    },
  });
})();
