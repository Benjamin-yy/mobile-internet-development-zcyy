"use strict";
const common_vendor = require("../../common/vendor.js");
const infoPage = () => "../info/info2.js";
const _sfc_main = {
  components: {
    infoPage
  },
  data() {
    return {
      news: []
    };
  },
  onLoad: function() {
    common_vendor.index.showLoading({
      title: "加载中······"
    });
    common_vendor.index.request({
      url: "https://unidemo.dcloud.net.cn/api/news",
      method: "GET",
      data: {},
      success: (res) => {
        this.news = res.data;
        common_vendor.index.hideLoading();
      },
      fail: (error) => {
        common_vendor.index.__f__("log", "at pages/index/index.vue:42", "请求失败:", error);
      },
      complete: () => {
        common_vendor.index.__f__("log", "at pages/index/index.vue:45", "请求完成");
      }
    });
  },
  methods: {
    openinfo(e) {
      const newsid = e.currentTarget.dataset.newsid;
      common_vendor.index.__f__("log", "at pages/index/index.vue:52", "newsid =", newsid);
      common_vendor.index.navigateTo({
        url: `/pages/info/info?newsid=${newsid}`
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.news, (item, index, i0) => {
      return {
        a: item.cover,
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.created_at),
        d: index,
        e: common_vendor.o((...args) => $options.openinfo && $options.openinfo(...args), index),
        f: item.post_id
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
