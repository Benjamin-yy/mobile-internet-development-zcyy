<template>
	<view class="content">
		<view class="title">{{title}}</view>
		<view class="art-content">
			<rich-text class="richText" :nodes="strings"></rich-text>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return {
				title:'',
				strings:'',
			}
		},
		onLoad:function(e){
			console.log('接收的参数：', e);
			uni.request({
				url: 'https://unidemo.dcloud.net.cn/api/news/36kr/'+e.newsid,
				method: 'GET',
				data: {},
				success: res => {
					console.log('接口返回数据：', res);
					this.title = res.data.title;
					this.strings=res.data.content;
				},
				fail: (err) => {
					console.error('请求失败：', err);
					uni.showToast({ title: '加载失败', icon: 'none' });
				},
				complete: () => {}
			});
		}
	}
</script>

<style>
	.content{
		padding: 10upx 2%; 
		width: 96%;
		flex-wrap: wrap;
	}
	.title{
		line-height: 2em;
		font-weight: 700;
		font-size: 38upx;
	}
	.art-content{
		line: height 2pm;
		
	}
</style>