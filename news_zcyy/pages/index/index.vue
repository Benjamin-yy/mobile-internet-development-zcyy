<template>
	<view class="content">
		<view class="uni-list">
			<view class="uni-list-cell" hover-class="uni-list-cell-hover" v-for="(item,index) in news" :key="index" @tap="openinfo" :data-newsid="item.post_id">
				<view class="uni-media-list">
					<image class="uni-media-list-logo" :src="item.cover"></image>
					<view class="uni-media-list-body">
						<view class="uni-media-list-text-top">{{item.title}}</view>
						<view class="uni-media-list-text-bottom uni-ellipsis">{{item.created_at}}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import infoPage from '../info/info.vue';
		export default {
			components: {
			    infoPage 
			  },
			data() {
				return {
					news:[]
				};
			},
			onLoad: function() {
				uni.showLoading({
					title:"加载中······"
				})
				uni.request({
					url: 'https://unidemo.dcloud.net.cn/api/news',
					method: 'GET',
					data: {},
					success: res => {
						//console.log(res);
						this.news = res.data; 
						uni.hideLoading();
					},
					fail: (error) => {
						console.log('请求失败:', error);
					},
					complete: () => {
						console.log('请求完成');
					}
				});
			},
			methods:{
				openinfo(e) {
					 const newsid = e.currentTarget.dataset.newsid; 
					    console.log('newsid =', newsid); 
					    uni.navigateTo({
					      url: `/pages/info/info?newsid=${newsid}`
					    });
				}
			}
		}
</script>

<style>
.content {
  padding: 20rpx;
  box-sizing: border-box;
}
.uni-list {
  width: 100%;
}
.uni-list-cell {
  margin-bottom: 20rpx;
  padding: 20rpx;
  background-color: #fff;
  border-radius: 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}
.uni-media-list {
  display: flex;
  flex-direction: column;
  width: 100%;
}
.uni-media-list-logo {
  width: 100%;
  height: 400rpx;
  object-fit: cover;
  margin-bottom: 15rpx;
  border-radius: 8rpx;
}
.uni-media-list-body {
  width: 100%;
}
.uni-media-list-text-top {
  font-size: 32rpx;
  line-height: 1.6;
  margin-bottom: 10rpx;
  color: #333;
}
.uni-media-list-text-bottom {
  font-size: 24rpx;
  color: #999;
}
</style>
