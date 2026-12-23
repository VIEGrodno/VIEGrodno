$('.part').hover (
	function() {
		$('.description1').html($(this).attr('description-data1'));
		$('.description1').fadeIn();
	},
//	function() {
//		$('.description1').fadeOut(50);
//	}
)


$('.part').hover (
	function() {
		$('.description2').html($(this).attr('description-data2'));
		$('.description2').fadeIn();
	},
//	function() {
//		$('.description2').fadeOut(2500);
//	}
)
