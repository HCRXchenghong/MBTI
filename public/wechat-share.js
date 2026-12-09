(function () {
  var signatureMeta = document.querySelector('meta[name="wechat-js-signature"]')
  if (!signatureMeta || signatureMeta.getAttribute('content') !== 'on') return

  var SHARE = {
    title: 'MBTI 测试',
    desc: '20 道题，测出你的 MBTI 动物人格',
    link: 'https://mbti.hcrx.ltd/mbti/',
    imgUrl: 'https://mbti.hcrx.ltd/share/mbti-6ce34b9b/wechat-card.jpg'
  }

  function loadSdk(callback) {
    if (window.wx) return callback()
    var script = document.createElement('script')
    script.src = 'https://res.wx.qq.com/open/js/jweixin-1.6.0.js'
    script.onload = callback
    script.onerror = function () {}
    document.head.appendChild(script)
  }

  function applyShare(wx) {
    function data(extra) {
      return Object.assign({
        title: SHARE.title,
        desc: SHARE.desc,
        link: SHARE.link,
        imgUrl: SHARE.imgUrl
      }, extra || {})
    }

    if (wx.updateAppMessageShareData) {
      wx.updateAppMessageShareData(data({ success: function () {} }))
    } else if (wx.onMenuShareAppMessage) {
      wx.onMenuShareAppMessage(data())
    }

    if (wx.updateTimelineShareData) {
      wx.updateTimelineShareData(data({ success: function () {} }))
    } else if (wx.onMenuShareTimeline) {
      wx.onMenuShareTimeline(data())
    }
  }

  function configure() {
    var url = location.href.split('#')[0]
    fetch('/api/wechat/signature?url=' + encodeURIComponent(url), { cache: 'no-store' })
      .then(function (response) { return response.ok ? response.json() : null })
      .then(function (config) {
        if (!config || !config.appId || !config.signature) return
        window.wx.config({
          debug: false,
          appId: config.appId,
          timestamp: config.timestamp,
          nonceStr: config.nonceStr,
          signature: config.signature,
          jsApiList: ['updateAppMessageShareData', 'updateTimelineShareData', 'onMenuShareAppMessage', 'onMenuShareTimeline']
        })
        window.wx.ready(function () { applyShare(window.wx) })
      })
      .catch(function () {})
  }

  loadSdk(configure)
})()
