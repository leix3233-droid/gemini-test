// pages/play/play.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    murl:'',
    mname:'',
    mauthor:'',
    mposter:''
    

  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    console.log(options);
    this.setData({
      mname:options.mn,
      mauthor:options.ma,
      murl: options.mu,
      mposter: options.mp
    });

    // if (this.data.mauthor=='展展与罗罗'){
    //   this.setData({
    //     mauthor:'辉哥'
    //   });
    // }
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    this.mplayer = wx.createAudioContext('musicplayer');
    // this.mplayer.stop();
    this.mplayer.play();
  },

  audioPause: function () {
    this.audioCtx.pause()
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})